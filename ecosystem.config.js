module.exports = {
    apps: [
        {
            name: "pbs-website",
            script: "npm",
            args: "start",
            env: {
                NODE_ENV: "production",
                PORT: 3000
            }
        }
    ]
};
