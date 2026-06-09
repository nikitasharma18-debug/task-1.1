export interface Proposal {
  id: string;
  title: string;
  status: string;
  author: string;
  created_at: string;
}

export async function getProposal(args: { id: string }): Promise<Proposal> {
  return {
    id: args.id,
    title: `Proposal ${args.id}`,
    status: "Draft",
    author: "Unknown",
    created_at: "2024-01-01"
  };
}
