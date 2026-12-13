import Head from 'next/head';

export default function Seo({ title, description }) {
  const full = title ? `${title}, Aveepsit Chowdhury` : 'Aveepsit Chowdhury, senior full-stack engineer';
  return (
    <Head>
      <title>{full}</title>
      <meta name="description" content={description || 'Aveepsit Chowdhury, senior full-stack engineer in Pune: React, Node.js, NestJS and TypeScript on AWS and Azure, now building with LLMs.'} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
  );
}
