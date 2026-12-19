// Config active : client.ts, ou une démo si la variable DEMO est définie (ex. DEMO=plombier).
import { client } from './client';
import plombier from './demos/plombier';
import restaurant from './demos/restaurant';

const demos = { plombier, restaurant };
const demo = process.env.DEMO as keyof typeof demos | undefined;

export const config = demo && demo in demos ? demos[demo] : client;
