import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Mail, MailOpen, Plus, Trash2, LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import logoAsset from "@/assets/techos-logo.jpg.asset.json";
import {
  getAdminOverview,
  setMessageRead,
  deleteMessage,
  saveService,
  deleteService,
  saveProduct,
  deleteProduct,
  saveTestimonial,
  deleteTestimonial,
  saveSettings,
} from "@/lib/admin.functions";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Techos Ghana" },
      { name: "description", content: "Manage Techos Ghana messages, services, portfolio, testimonials, and contact details." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

type Row = Record<string, any>;

function AdminPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const fetchOverview = useServerFn(getAdminOverview);

  const overview = useQuery({
    queryKey: ["admin-overview"],
    queryFn: () => fetchOverview(),
    retry: false,
  });

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["admin-overview"] });

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };

  if (overview.isLoading) {
    return (
      <div className="grid min-h-dvh place-items-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (overview.isError) {
    return (
      <div className="mx-auto grid min-h-dvh max-w-md place-items-center px-4 text-center">
        <div>
          <h1 className="font-display text-xl font-bold">You don't have admin access</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            This account isn't the site administrator. Sign in with the admin account.
          </p>
          <Button className="mt-6" onClick={signOut}>Sign out</Button>
        </div>
      </div>
    );
  }

  const data = overview.data!;
  const unread = (data.messages as Row[]).filter((m) => !m.is_read).length;

  return (
    <div className="min-h-dvh bg-muted/30">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <img src={logoAsset.url} alt="Techos Ghana" className="h-8 w-auto" />
            <span className="font-display text-sm font-semibold text-muted-foreground">Admin</span>
          </div>
          <Button variant="outline" size="sm" onClick={signOut}>
            <LogOut /> Sign out
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="font-display text-2xl font-bold">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {unread > 0 ? `${unread} unread message${unread > 1 ? "s" : ""}` : "No unread messages"}
        </p>

        <Tabs defaultValue="messages" className="mt-6">
          <TabsList className="flex-wrap">
            <TabsTrigger value="messages">Messages</TabsTrigger>
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="products">Portfolio</TabsTrigger>
            <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
            <TabsTrigger value="settings">Contact details</TabsTrigger>
          </TabsList>

          <TabsContent value="messages" className="mt-6">
            <Messages rows={data.messages as Row[]} onDone={refresh} />
          </TabsContent>

          <TabsContent value="services" className="mt-6">
            <Collection
              rows={data.services as Row[]}
              onDone={refresh}
              saveFn={saveService}
              deleteFn={deleteService}
              label="service"
              blank={{ slug: "", title: "", description: "", icon: "Code2", features: "", accent: "blue", sort_order: 0 }}
              fields={serviceFields}
            />
          </TabsContent>

          <TabsContent value="products" className="mt-6">
            <Collection
              rows={data.products as Row[]}
              onDone={refresh}
              saveFn={saveProduct}
              deleteFn={deleteProduct}
              label="portfolio item"
              blank={{ slug: "", title: "", description: "", icon: "Globe", features: "", accent: "blue", category: "App", image_url: "", link_url: "", sort_order: 0 }}
              fields={[...serviceFields, { key: "category", label: "Category (App or Website)" }, { key: "image_url", label: "Image link (optional)" }, { key: "link_url", label: "Website or app link (optional)" }]}
            />
          </TabsContent>

          <TabsContent value="testimonials" className="mt-6">
            <Collection
              rows={data.testimonials as Row[]}
              onDone={refresh}
              saveFn={saveTestimonial}
              deleteFn={deleteTestimonial}
              label="testimonial"
              blank={{ name: "", role: "", company: "", quote: "", initials: "", sort_order: 0 }}
              titleKey="name"
              fields={[
                { key: "name", label: "Name" },
                { key: "role", label: "Role" },
                { key: "company", label: "Company" },
                { key: "quote", label: "Quote", multiline: true },
                { key: "initials", label: "Initials" },
                { key: "sort_order", label: "Order" },
              ]}
            />
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <SettingsForm row={(data.settings as Row) ?? {}} onDone={refresh} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

type Field = { key: string; label: string; multiline?: boolean };

const serviceFields: Field[] = [
  { key: "title", label: "Title" },
  { key: "slug", label: "Slug (web address part)" },
  { key: "description", label: "Description", multiline: true },
  { key: "features", label: "Features (one per line)", multiline: true },
  { key: "icon", label: "Icon name" },
  { key: "accent", label: "Accent colour (blue or red)" },
  { key: "sort_order", label: "Order" },
];

function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-2xl border border-border bg-card p-5 shadow-card-soft">{children}</div>;
}

function Messages({ rows, onDone }: { rows: Row[]; onDone: () => void }) {
  const toggle = useServerFn(setMessageRead);
  const remove = useServerFn(deleteMessage);

  const mark = useMutation({
    mutationFn: (v: { id: string; isRead: boolean }) => toggle({ data: v }),
    onSuccess: onDone,
    onError: (e: Error) => toast.error(e.message),
  });
  const del = useMutation({
    mutationFn: (id: string) => remove({ data: { id } }),
    onSuccess: () => { toast.success("Message deleted"); onDone(); },
    onError: (e: Error) => toast.error(e.message),
  });

  if (rows.length === 0) {
    return <Card><p className="text-sm text-muted-foreground">No messages yet. Anything sent through your contact form appears here.</p></Card>;
  }

  return (
    <div className="space-y-4">
      {rows.map((m) => (
        <Card key={m.id}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="font-display font-semibold">
                {m.subject} {!m.is_read && <span className="ml-2 rounded bg-brand-red px-2 py-0.5 text-xs text-white">New</span>}
              </div>
              <div className="text-sm text-muted-foreground">
                {m.name} · <a className="underline-offset-4 hover:underline" href={`mailto:${m.email}`}>{m.email}</a>
                {m.phone ? ` · ${m.phone}` : ""}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{new Date(m.created_at).toLocaleString()}</div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => mark.mutate({ id: m.id, isRead: !m.is_read })}>
                {m.is_read ? <><Mail /> Mark unread</> : <><MailOpen /> Mark read</>}
              </Button>
              <Button variant="outline" size="sm" onClick={() => del.mutate(m.id)}>
                <Trash2 />
              </Button>
            </div>
          </div>
          <p className="mt-4 whitespace-pre-wrap text-sm">{m.message}</p>
        </Card>
      ))}
    </div>
  );
}

function toForm(row: Row, fields: Field[]) {
  const out: Row = { id: row.id };
  for (const f of fields) {
    const v = row[f.key];
    out[f.key] = Array.isArray(v) ? v.join("\n") : v == null ? "" : String(v);
  }
  return out;
}

function Collection({
  rows,
  onDone,
  saveFn,
  deleteFn,
  label,
  blank,
  fields,
  titleKey = "title",
}: {
  rows: Row[];
  onDone: () => void;
  saveFn: any;
  deleteFn: any;
  label: string;
  blank: Row;
  fields: Field[];
  titleKey?: string;
}) {
  const save = useServerFn(saveFn);
  const remove = useServerFn(deleteFn);
  const [editing, setEditing] = useState<Row | null>(null);

  const saveM = useMutation({
    mutationFn: (values: Row) => save({ data: values }),
    onSuccess: () => { toast.success("Saved"); setEditing(null); onDone(); },
    onError: (e: Error) => toast.error(e.message),
  });
  const delM = useMutation({
    mutationFn: (id: string) => remove({ data: { id } }),
    onSuccess: () => { toast.success("Deleted"); onDone(); },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="space-y-4">
      {editing ? (
        <Card>
          <h2 className="font-display text-lg font-bold">
            {editing.id ? `Edit ${label}` : `New ${label}`}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.key} className={f.multiline ? "sm:col-span-2" : undefined}>
                <Label htmlFor={f.key}>{f.label}</Label>
                <div className="mt-1.5">
                  {f.multiline ? (
                    <Textarea
                      id={f.key}
                      rows={4}
                      value={editing[f.key] ?? ""}
                      onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                    />
                  ) : (
                    <Input
                      id={f.key}
                      value={editing[f.key] ?? ""}
                      onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex gap-3">
            <Button onClick={() => saveM.mutate(editing)} disabled={saveM.isPending}>
              {saveM.isPending ? "Saving..." : "Save"}
            </Button>
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
          </div>
        </Card>
      ) : (
        <Button onClick={() => setEditing({ ...blank })}><Plus /> Add {label}</Button>
      )}

      <div className="space-y-3">
        {rows.map((r) => (
          <Card key={r.id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="font-display font-semibold">{r[titleKey]}</div>
                <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{r.description ?? r.quote}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setEditing(toForm(r, fields))}>Edit</Button>
                <Button variant="outline" size="sm" onClick={() => delM.mutate(r.id)}><Trash2 /></Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

const settingsFields: Field[] = [
  { key: "name", label: "Company name" },
  { key: "tagline", label: "Tagline" },
  { key: "phone", label: "Phone" },
  { key: "whatsapp", label: "WhatsApp number" },
  { key: "email", label: "Email" },
  { key: "address", label: "Office address" },
  { key: "twitter", label: "X (Twitter) link" },
  { key: "linkedin", label: "LinkedIn link" },
  { key: "instagram", label: "Instagram link" },
];

function SettingsForm({ row, onDone }: { row: Row; onDone: () => void }) {
  const save = useServerFn(saveSettings);
  const [form, setForm] = useState<Row>(() => {
    const out: Row = {};
    for (const f of settingsFields) out[f.key] = row[f.key] ?? "";
    return out;
  });

  const saveM = useMutation({
    mutationFn: () => save({ data: form }),
    onSuccess: () => { toast.success("Contact details saved"); onDone(); },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <Card>
      <h2 className="font-display text-lg font-bold">Contact details & social links</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {settingsFields.map((f) => (
          <div key={f.key}>
            <Label htmlFor={`s-${f.key}`}>{f.label}</Label>
            <div className="mt-1.5">
              <Input
                id={`s-${f.key}`}
                value={form[f.key] ?? ""}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
              />
            </div>
          </div>
        ))}
      </div>
      <Button className="mt-5" onClick={() => saveM.mutate()} disabled={saveM.isPending}>
        {saveM.isPending ? "Saving..." : "Save changes"}
      </Button>
    </Card>
  );
}
