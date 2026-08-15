import { getMarathon } from "@/lib/marathon";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const marathon = getMarathon(id);

  if (!marathon) {
    return Response.json(
      {
        success: false,
        error: {
          code: "MARATHON_NOT_FOUND",
          message: "해당 마라톤 대회를 찾을 수 없습니다.",
        },
      },
      { status: 404 },
    );
  }

  return Response.json({ success: true, data: marathon });
}
