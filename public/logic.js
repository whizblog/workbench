export function requestExample(endpoint, language = 'curl', values) {
  const method = endpoint.method,
    path = endpoint.path,
    base = 'https://api.example.test/v1' + path;
  if (!['GET', 'POST'].includes(method) || !/^\/[a-z0-9_/-]+$/.test(path))
    throw new Error('Invalid endpoint.');
  const data = values || {
    title: 'Another useful thing',
    url: 'https://example.org',
  };
  const query =
    method === 'GET' && values
      ? new URLSearchParams(Object.entries(values).filter(([, v]) => v !== ''))
      : null;
  const url = base + (query?.size ? '?' + query.toString() : '');
  const body = JSON.stringify(data);
  const shell = (s) => "'" + s.replaceAll("'", "'\"'\"'") + "'";
  if (language === 'javascript')
    return (
      'const response = await fetch(' +
      JSON.stringify(url) +
      ', {\n  method: ' +
      JSON.stringify(method) +
      ',\n  headers: { Authorization: "Bearer YOUR_TOKEN"' +
      (method === 'POST' ? ', "Content-Type": "application/json"' : '') +
      ' }' +
      (method === 'POST' ? ',\n  body: JSON.stringify(' + body + ')' : '') +
      '\n});\nconst data = await response.json();'
    );
  if (language === 'python')
    return (
      'import json\nfrom urllib.request import Request, urlopen\n\nrequest = Request(\n    ' +
      JSON.stringify(url) +
      ',\n    method=' +
      JSON.stringify(method) +
      ',\n    headers={"Authorization": "Bearer YOUR_TOKEN"' +
      (method === 'POST' ? ', "Content-Type": "application/json"' : '') +
      '}' +
      (method === 'POST'
        ? ',\n    data=json.dumps(' + body + ').encode()'
        : '') +
      '\n)\nwith urlopen(request) as response:\n    data = json.load(response)'
    );
  return (
    'curl --request ' +
    method +
    ' \\\n  ' +
    JSON.stringify(url) +
    ' \\\n  --header "Authorization: Bearer YOUR_TOKEN"' +
    (method === 'POST'
      ? ' \\\n  --header "Content-Type: application/json" \\\n  --data ' +
        shell(body)
      : '')
  );
}
