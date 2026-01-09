import {config} from 'dotenv';
config({path: `.env.local`});

import '@/ai/flows/personalized-product-recommendations.ts';
