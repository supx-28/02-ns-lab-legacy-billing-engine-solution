import { createApp } from './app';

const PORT = process.env.PORT ?? 3000;
createApp().then((app) =>
  app.listen(PORT, () => console.log(`legacy-billing-engine on http://localhost:${PORT}`)),
);
