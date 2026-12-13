"""Receive a browser transcript capture on loopback and write it once."""
import argparse
from functools import partial
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
from pathlib import Path
from urllib.parse import parse_qs


class Receiver(BaseHTTPRequestHandler):
    def __init__(self, *args, output, **kwargs):
        self.output = output
        super().__init__(*args, **kwargs)

    def reply(self, status, body, kind='text/plain'):
        self.send_response(status)
        self.send_header('Content-Type', f'{kind}; charset=utf-8')
        self.end_headers()
        self.wfile.write(body.encode())

    def do_GET(self):
        if self.path != '/capture':
            return self.send_error(404)
        self.reply(200, '<!doctype html><html lang="en"><meta charset="utf-8">'
                   '<title>Local publication import</title><form method="post">'
                   '<label>Conversation data<textarea name="capture" required></textarea></label>'
                   '<button>Save capture</button></form></html>', 'text/html')

    def do_POST(self):
        if self.path != '/capture':
            return self.send_error(404)
        if self.headers.get('Origin') != f'http://127.0.0.1:{self.server.server_port}':
            return self.send_error(403)
        try:
            size = int(self.headers.get('Content-Length', '0'))
            if not 0 < size <= 16 * 1024 * 1024:
                return self.send_error(413)
            payload = parse_qs(self.rfile.read(size).decode(), max_num_fields=1)['capture'][0]
            data = json.loads(payload)
            if not isinstance(data, dict) or not data.get('messages'):
                raise ValueError('Missing messages')
            with self.output.open('x', encoding='utf-8') as destination:
                json.dump(data, destination, ensure_ascii=False, indent=2)
        except FileExistsError:
            return self.send_error(409, 'Capture already exists')
        except (KeyError, ValueError):
            return self.send_error(400, 'Invalid transcript capture')
        self.reply(201, 'Capture saved')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path)
    parser.add_argument('--port', type=int, default=8886)
    args = parser.parse_args()
    with HTTPServer(('127.0.0.1', args.port), partial(Receiver, output=args.output)) as server:
        server.serve_forever()
