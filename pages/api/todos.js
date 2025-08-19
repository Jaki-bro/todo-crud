import { prisma } from "@/lib/prisma";

export default async function handler(req, res) {
  if (req.method === "GET") {
    const todos = await prisma.todo.findMany();
    return res.json(todos);
  }

  if (req.method === "POST") {
    const { title } = req.body;
    const todo = await prisma.todo.create({
      data: { title },
    });
    return res.json(todo);
  }
}
