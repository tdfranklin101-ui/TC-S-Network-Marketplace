import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { db, artifacts, downloadTokens } from '@tcs-network/shared';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3005;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'marketplace' });
});

app.get('/api/artifacts', async (req, res) => {
  try {
    const allArtifacts = await db.select().from(artifacts).where({ active: true });
    res.json(allArtifacts);
  } catch (error) {
    console.error('Error fetching artifacts:', error);
    res.status(500).json({ error: 'Failed to fetch artifacts' });
  }
});

app.get('/api/artifacts/:slug', async (req, res) => {
  try {
    const artifact = await db.select().from(artifacts).where({ slug: req.params.slug }).limit(1);
    if (artifact.length === 0) {
      return res.status(404).json({ error: 'Artifact not found' });
    }
    res.json(artifact[0]);
  } catch (error) {
    console.error('Error fetching artifact:', error);
    res.status(500).json({ error: 'Failed to fetch artifact' });
  }
});

app.listen(PORT, () => {
  console.log(`Marketplace API running on port ${PORT}`);
});
