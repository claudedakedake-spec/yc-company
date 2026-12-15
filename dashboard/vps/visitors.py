#!/usr/bin/env python3
"""YC 실적: 하루(한국 시간) 동안 서비스(사이트)별 방문자 수를 센다.

- 방문자 = 그날 같은 사이트에 온 (IP, 브라우저) 짝의 수. 봇·스캐너·정적 파일 요청은 뺀다.
- IP는 세는 동안 메모리에서만 쓰고 저장하지 않는다. 결과는 숫자만 /var/lib/yc/visitors.jsonl에 한 줄씩 쌓는다.
- nginx 기록 줄 끝에 "$host"가 붙은 형식(log_format yc_host)만 센다.
사용: visitors.py [YYYY-MM-DD]   (생략하면 어제, 한국 시간)
서버 위치: /opt/yc/visitors.py, 실행: /etc/cron.d/yc-visitors (30 15 * * * UTC = 매일 00:30 KST)
"""
import json, os, re, sys, gzip, hashlib
from datetime import datetime, timedelta, timezone

KST = timezone(timedelta(hours=9))
LOGS = ['/var/log/nginx/access.log.2.gz', '/var/log/nginx/access.log.1', '/var/log/nginx/access.log']
OUT = '/var/lib/yc/visitors.jsonl'
LINE = re.compile(r'^(\S+) \S+ \S+ \[([^\]]+)\] "(\S+) (\S+)[^"]*" (\d{3}) \S+ "[^"]*" "([^"]*)" "([^"]*)"$')
BOT = re.compile(r'bot|crawl|spider|slurp|curl|wget|python|go-http|scan|headless|monitor|uptime|zgrab|masscan|httpclient|java/|okhttp', re.I)
ASSET = re.compile(r'\.(js|css|png|jpe?g|gif|svg|ico|webp|woff2?|ttf|map|json|txt|xml|mp3|mp4|webmanifest)(\?|$)', re.I)


def count(day):
    seen = {}
    for path in LOGS:
        if not os.path.exists(path):
            continue
        opener = gzip.open if path.endswith('.gz') else open
        with opener(path, 'rt', encoding='utf-8', errors='replace') as f:
            for line in f:
                m = LINE.match(line.rstrip('\n'))
                if not m:
                    continue
                ip, ts, method, url, status, ua, host = m.groups()
                when = datetime.strptime(ts, '%d/%b/%Y:%H:%M:%S %z').astimezone(KST)
                if when.date() != day or method not in ('GET', 'POST') or int(status) >= 400:
                    continue
                if BOT.search(ua) or ASSET.search(url) or not ua or ua == '-':
                    continue
                host = host.lower().split(':')[0]
                if not host.endswith('gomaru.cloud'):
                    continue
                key = hashlib.sha256(f'{ip}|{ua}'.encode()).digest()[:8]
                seen.setdefault(host, set()).add(key)
    return {h: len(v) for h, v in sorted(seen.items())}


def main():
    day = (datetime.strptime(sys.argv[1], '%Y-%m-%d').date() if len(sys.argv) > 1
           else (datetime.now(KST) - timedelta(days=1)).date())
    result = {'date': day.isoformat(), 'visitors': count(day)}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    lines = []
    if os.path.exists(OUT):
        with open(OUT, encoding='utf-8') as f:
            lines = [l for l in f if l.strip() and json.loads(l).get('date') != result['date']]
    lines.append(json.dumps(result, ensure_ascii=False) + '\n')
    lines.sort(key=lambda l: json.loads(l)['date'])
    with open(OUT + '.tmp', 'w', encoding='utf-8') as f:
        f.writelines(lines)
    os.replace(OUT + '.tmp', OUT)
    print(json.dumps(result, ensure_ascii=False))


if __name__ == '__main__':
    main()
