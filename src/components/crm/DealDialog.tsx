import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { data, site } from "@/content";
import type { Deal, DealStage } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormField } from "@/components/admin/FormField";
import { dealStageLabel, toneFor } from "./statusMap";
import { useCrm } from "./CrmProvider";

const schema = z.object({
  name: z.string().min(1),
  company: z.string().min(1),
  contactId: z.string().min(1),
  stage: z.enum(["lead", "qualified", "proposal", "negotiation", "won", "lost"]),
  amount: z.coerce.number().positive(),
  probability: z.coerce.number().min(0).max(100),
  expectedClose: z.string().min(1),
  owner: z.string().min(1),
});
type FormValues = z.infer<typeof schema>;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  deal?: Deal | null;
}

/**
 * Create/edit dialog for a deal. Submitting only mutates in-session state and
 * reports a demo toast — it never claims a server save. 仅更新会话内状态并提示演示，
 * 绝不谎称落库。
 */
export function DealDialog({ open, onOpenChange, deal }: Props) {
  const { dispatch, notify } = useCrm();
  const defaultValues: FormValues = React.useMemo(
    () => ({
      name: deal?.name ?? "",
      company: deal?.company ?? "",
      contactId: deal?.contactId ?? data.contacts[0]?.id ?? "",
      stage: deal?.stage ?? "lead",
      amount: deal?.amount ?? 0,
      probability: deal?.probability ?? 10,
      expectedClose: deal?.expectedClose ?? "2025-12-31",
      owner: deal?.owner ?? data.users[0]?.id ?? "u1",
    }),
    [deal],
  );
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues });

  React.useEffect(() => {
    if (open) reset(defaultValues);
  }, [open, defaultValues, reset]);

  const onSubmit = (values: FormValues) => {
    const record: Deal = {
      id: deal?.id ?? `d-new-${Date.now()}`,
      name: values.name,
      company: values.company,
      contactId: values.contactId,
      stage: values.stage as DealStage,
      amount: values.amount,
      owner: values.owner,
      probability: values.probability,
      expectedClose: values.expectedClose,
      createdAt: deal?.createdAt ?? new Date().toISOString().slice(0, 10),
    };
    dispatch({ type: "upsert-deal", deal: record });
    notify(site.pages.deals.formSaved, "success");
    onOpenChange(false);
  };

  const stage = watch("stage");
  const owner = watch("owner");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{deal ? site.pages.deals.editDeal : site.pages.deals.newDeal}</DialogTitle>
          <DialogDescription>{site.pages.deals.dialogIntro}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label={site.pages.deals.formName} htmlFor="deal-name" error={errors.name && site.pages.deals.formRequired} className="sm:col-span-2">
            <Input id="deal-name" {...register("name")} />
          </FormField>
          <FormField label={site.pages.deals.formCompany} htmlFor="deal-company" error={errors.company && site.pages.deals.formRequired}>
            <Input id="deal-company" {...register("company")} />
          </FormField>
          <FormField label={site.pages.deals.formContact} htmlFor="deal-contact">
            <Select value={watch("contactId")} onValueChange={(v) => setValue("contactId", v)}>
              <SelectTrigger id="deal-contact">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {data.contacts.slice(0, 20).map((contact) => (
                  <SelectItem key={contact.id} value={contact.id}>
                    {contact.name} · {contact.company}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
          <FormField label={site.pages.deals.formStage} htmlFor="deal-stage">
            <Select value={stage} onValueChange={(v) => setValue("stage", v as DealStage)}>
              <SelectTrigger id="deal-stage">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(["lead", "qualified", "proposal", "negotiation", "won", "lost"] as DealStage[]).map((value) => (
                  <SelectItem key={value} value={value}>
                    {dealStageLabel(value)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
          <FormField label={site.pages.deals.formOwner} htmlFor="deal-owner">
            <Select value={owner} onValueChange={(v) => setValue("owner", v)}>
              <SelectTrigger id="deal-owner">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {data.users.map((user) => (
                  <SelectItem key={user.id} value={user.id}>
                    {user.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
          <FormField label={site.pages.deals.formAmount} htmlFor="deal-amount" error={errors.amount && site.pages.deals.formInvalidAmount}>
            <Input id="deal-amount" type="number" min={0} step={100} {...register("amount")} />
          </FormField>
          <FormField label={site.pages.deals.formProbability} htmlFor="deal-prob">
            <Input id="deal-prob" type="number" min={0} max={100} step={5} {...register("probability")} />
          </FormField>
          <FormField label={site.pages.deals.formClose} htmlFor="deal-close">
            <Input id="deal-close" type="date" {...register("expectedClose")} />
          </FormField>
          <div className="sm:col-span-2 flex items-center justify-between gap-2 rounded-md bg-surface-2 px-3 py-2 text-xs text-muted">
            <span>{toneFor("deal", stage) === "neutral" ? "" : ""}{site.ui.unsavedNotice}</span>
          </div>
          <DialogFooter className="sm:col-span-2">
            <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
              {site.ui.cancel}
            </Button>
            <Button type="submit">{site.ui.save}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
