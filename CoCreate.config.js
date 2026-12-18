module.exports = {
    "organizationId": "",
    "key": "",
    "host": "",
    "sources": [
        {
            "array": "files",
            "object": {
                "name": "index.html",
                "path": "/docs/search",
                "pathname": "/docs/search/index.html",
                "src": "{{./docs/index.html}}",
                "host": [
                    "*"
                ],
                "directory": "search",
                "content-type": "{{content-type}}",
                "public": "true"
            }
        }
    ]
};