import { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../lib/prisma';
import { authenticate } from '../../lib/authenticate';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'GET':
      try {
        const { id } = req.query;
        const user = await prisma.user.findUnique({ where: { id: Number(id) } });

        if (!user) {
          return res.status(404).json({ error: 'User not found' });
        }

        return res.status(200).json(user);
      } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Internal server error' });
      }
    case 'PUT':
      try {
        const { id } = req.query;
        const { name, skill_level, location, profile_visibility } = req.body;

        const user = await prisma.user.update({
          where: { id: Number(id) },
          data: { name, skill_level, location, profile_visibility }
        });

        return res.status(200).json(user);
      } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Internal server error' });
      }
    default:
      res.setHeader('Allow', ['GET', 'PUT']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
