"use client";

import { useState, useTransition } from "react";
import { Eye, Send } from "lucide-react";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { saveInquiryResponse } from "@/app/(site)/admin/inquiries/actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { formatAdminDate } from "@/lib/admin";

export type AdminInquiryDetail = {
  id: string;
  type: string;
  email: string;
  title: string;
  site: string | null;
  content: string;
  status: string;
  admin_note: string | null;
  response: string | null;
  responded_at: string | null;
  created_at: string;
};

export default function InquiryDetailDialog({
  inquiry,
}: {
  inquiry: AdminInquiryDetail;
}) {
  const [open, setOpen] = useState(false);
  const initialStatus = inquiry.status === "resolved" ? "resolved" : "in_progress";
  const [status, setStatus] = useState<"in_progress" | "resolved">(
    initialStatus,
  );
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    formData.set("status", status);
    startTransition(async () => {
      const result = await saveInquiryResponse(inquiry.id, formData);
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      toast.success("문의 답변이 저장되었습니다.");
      setOpen(false);
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="outline" size="icon-sm" aria-label="문의 관리" />
        }
      >
        <Eye aria-hidden="true" />
        <span className="sr-only">문의 관리</span>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-cafe24 text-2xl text-emerald-600 dark:text-emerald-400">
            {inquiry.title}
          </DialogTitle>
          <DialogDescription>
            {inquiry.email} · {formatAdminDate(inquiry.created_at)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 rounded-lg bg-muted p-4">
          <p className="whitespace-pre-wrap text-sm leading-6">
            {inquiry.content}
          </p>
          {inquiry.site && (
            <a
              href={inquiry.site}
              target="_blank"
              rel="noreferrer"
              className="block break-all text-xs text-emerald-600 underline underline-offset-4"
            >
              {inquiry.site}
            </a>
          )}
        </div>

        <form action={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor={`status-${inquiry.id}`}>처리 상태</Label>
            <Select
              value={status}
              onValueChange={(value) => {
                if (value === "in_progress" || value === "resolved") {
                  setStatus(value);
                }
              }}
            >
              <SelectTrigger
                id={`status-${inquiry.id}`}
                className="w-full"
                aria-label="문의 처리 상태"
              >
                <SelectValue>
                  {status === "resolved" ? "답변완료" : "처리중"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="in_progress">처리중</SelectItem>
                <SelectItem value="resolved">답변완료</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor={`response-${inquiry.id}`}>답변 내용</Label>
            <Textarea
              id={`response-${inquiry.id}`}
              name="response"
              defaultValue={inquiry.response ?? ""}
              placeholder="회원에게 전달할 답변을 입력해 주세요."
              className="min-h-36 resize-y"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`admin-note-${inquiry.id}`}>관리자 메모</Label>
            <Textarea
              id={`admin-note-${inquiry.id}`}
              name="adminNote"
              defaultValue={inquiry.admin_note ?? ""}
              placeholder="관리자만 확인할 메모입니다."
              className="min-h-20 resize-y"
            />
          </div>
          {inquiry.responded_at && (
            <p className="text-xs text-muted-foreground">
              마지막 답변: {formatAdminDate(inquiry.responded_at)}
            </p>
          )}
          <DialogFooter>
            <Button
              type="submit"
              size="lg"
              variant="destructive"
              disabled={isPending}
            >
              <Send aria-hidden="true" className="size-3.5" />
              {isPending ? "저장 중..." : "답변 저장"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
