module.exports = {
    organizationId: "",
    key: "",
    host: "",
    sources: [
        {
            array: "files",
            object: {
                name: "index.html",
                path: "/docs/geolocation",
                pathname: "/docs/geolocation/index.html",
                src: "{{./docs/index.html}}",
                host: ["CoCreateJS.com", "general.CoCreateJS.com"],
                directory: "geolocation",
                "content-type": "{{content-type}}",
                public: "true"
            }
        }
    ]
};
