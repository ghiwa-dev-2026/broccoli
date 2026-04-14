import { buildConfig } from 'payload/config';
import path from 'path';

export default buildConfig({
  serverURL: 'http://localhost:3000',
  admin: {
    user: 'admin',
    password: 'password', 
  },
  collections: [
    {
      slug: 'products',
      labels: { singular: 'Product', plural: 'Products' },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'price', type: 'number', required: true },
      ],
    },
  ],
  db: {
    url: 'postgresql://neondb_owner:npg_Bu0aRl4phtQL@ep-winter-river-abmtokx7-pooler.eu-west-2.aws.neon.tech/broccolidb?sslmode=require&channel_binding=require', 
  },
  uploads: {
    staticDir: path.resolve(__dirname, 'uploads'),
    adminThumbnail: true,
  },
});