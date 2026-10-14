/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    async redirects() {
        return [
            {
                source: '/discord',
                destination: 'https://discord.gg/bore',
                permanent: true,
            },
            {
                source: '/support',
                destination: 'https://discord.gg/bore',
                permanent: true,
            },
            {
                source: '/cmds',
                destination: '/commands',
                permanent: true,
            },
            {
                source: '/help',
                destination: '/commands',
                permanent: true,
            },
            {
                source: '/invite',
                destination: 'https://discordapp.com/oauth2/authorize?client_id=1559611563772477560&scope=bot+applications.commands&permissions=8',
                permanent: true,
            },
            {
                source: '/embeds',
                destination: 'https://embeds.bore.rest',
                permanent: true,
            },
            {
                source: '/docs',
                destination: 'https://docs.bore.rest',
                permanent: true,
            },
            {
                source: '/variables',
                destination: 'https://docs.bore.rest/embeds/variables',
                permanent: true,
            },
            {
                source: '/beta',
                destination: '/apply',
                permanent: true,
            }
        ]
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },
};

export default nextConfig;
