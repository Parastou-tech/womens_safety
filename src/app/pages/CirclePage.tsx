import { UserPlus, MapPin, Clock, Battery, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useApp, relativeTime, type Member } from "../store";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

type FormState = {
  name: string;
  email: string;
  location: string;
  status: string;
};

const EMPTY_FORM: FormState = { name: "", email: "", location: "", status: "" };

const AVATAR_PALETTE = [
  "bg-brand-magenta text-white",
  "bg-brand-sky text-brand-teal-dark",
  "bg-brand-peach text-brand-plum",
  "bg-brand-lime text-brand-teal-dark",
  "bg-brand-lavender text-brand-plum",
  "bg-brand-olive text-white",
];

export function CirclePage() {
  const { state, actions } = useApp();
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<Member | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Member | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  const openAdd = () => {
    setForm(EMPTY_FORM);
    setAddOpen(true);
  };

  const openEdit = (m: Member) => {
    setForm({ name: m.name, email: m.email, location: m.location, status: m.status });
    setEditing(m);
  };

  const submitAdd = () => {
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Name and email are required");
      return;
    }
    actions.addMember(form);
    toast.success(`${form.name} added to your circle`);
    setAddOpen(false);
  };

  const submitEdit = () => {
    if (!editing) return;
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Name and email are required");
      return;
    }
    actions.updateMember(editing.id, form);
    toast.success("Member updated");
    setEditing(null);
  };

  const doDelete = () => {
    if (!confirmDelete) return;
    actions.removeMember(confirmDelete.id);
    toast.success(`${confirmDelete.name} removed from your circle`);
    setConfirmDelete(null);
    setEditing(null);
  };

  return (
    <div className="h-full flex flex-col bg-brand-cream-soft">
      <header className="bg-brand-teal text-white px-4 py-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-2xl tracking-tight">My Circle</h1>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 bg-brand-lime text-brand-teal-dark px-4 py-2 rounded-full hover:bg-brand-lime/90 font-medium shadow-sm"
          >
            <UserPlus className="w-4 h-4" strokeWidth={2} />
            <span className="text-sm">Add</span>
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-auto px-4 py-4">
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            {state.members.length} {state.members.length === 1 ? "member" : "members"} in your circle
          </p>
        </div>

        <div className="space-y-4">
          {state.members.length === 0 && (
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-brand-teal/5">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-brand-teal-soft flex items-center justify-center">
                <UserPlus className="w-6 h-6 text-brand-teal" />
              </div>
              <p className="font-display text-lg text-brand-teal-dark">Your circle is empty</p>
              <p className="text-sm text-muted-foreground mb-4">
                Add trusted people who can see your location and get alerted.
              </p>
              <Button onClick={openAdd} className="bg-brand-teal hover:bg-brand-teal-dark">
                Add your first member
              </Button>
            </div>
          )}

          {state.members.map((member, i) => (
            <button
              key={member.id}
              onClick={() => openEdit(member)}
              className="w-full text-left bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow border border-brand-teal/5"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-display text-lg ${AVATAR_PALETTE[i % AVATAR_PALETTE.length]}`}
                  >
                    {member.name[0]}
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-teal-dark">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-brand-lime/40 px-2 py-1 rounded-full">
                  <div className="w-1.5 h-1.5 bg-brand-olive rounded-full" />
                  <span className="text-xs text-brand-teal-dark font-medium">Safe</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-brand-teal" strokeWidth={1.75} />
                  <span>{member.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 text-brand-teal" strokeWidth={1.75} />
                    <span>Last seen {relativeTime(member.lastSeenISO)}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Battery className="w-4 h-4 text-brand-teal" strokeWidth={1.75} />
                    <span>{member.battery}%</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-brand-teal/10">
                <p className="text-sm text-foreground/80">{member.status}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Add dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-brand-teal-dark">
              Add to your circle
            </DialogTitle>
            <DialogDescription>
              They'll be able to see your location when sharing is on.
            </DialogDescription>
          </DialogHeader>
          <MemberForm form={form} setForm={setForm} />
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-brand-teal hover:bg-brand-teal-dark" onClick={submitAdd}>
              Add member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit dialog */}
      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-brand-teal-dark">
              Edit {editing?.name}
            </DialogTitle>
            <DialogDescription>Update info or remove this person.</DialogDescription>
          </DialogHeader>
          <MemberForm form={form} setForm={setForm} />
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              className="text-brand-magenta border-brand-magenta/30 hover:bg-brand-magenta/10 hover:text-brand-magenta"
              onClick={() => editing && setConfirmDelete(editing)}
            >
              <Trash2 className="w-4 h-4 mr-1" /> Remove
            </Button>
            <div className="flex gap-2 sm:ml-auto">
              <Button variant="outline" onClick={() => setEditing(null)}>
                Cancel
              </Button>
              <Button className="bg-brand-teal hover:bg-brand-teal-dark" onClick={submitEdit}>
                Save
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirm */}
      <AlertDialog open={!!confirmDelete} onOpenChange={(o) => !o && setConfirmDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-xl text-brand-teal-dark">
              Remove {confirmDelete?.name}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              They'll no longer be in your circle or receive your alerts.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={doDelete}
              className="bg-brand-magenta hover:bg-brand-plum"
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function MemberForm({
  form,
  setForm,
}: {
  form: FormState;
  setForm: (f: FormState) => void;
}) {
  return (
    <div className="space-y-3 py-2">
      <div>
        <Label htmlFor="m-name">Name</Label>
        <Input
          id="m-name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Jamie"
        />
      </div>
      <div>
        <Label htmlFor="m-email">Email</Label>
        <Input
          id="m-email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="jamie@email.com"
        />
      </div>
      <div>
        <Label htmlFor="m-location">Location (optional)</Label>
        <Input
          id="m-location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          placeholder="Home / Work / Campus"
        />
      </div>
      <div>
        <Label htmlFor="m-status">Status (optional)</Label>
        <Input
          id="m-status"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          placeholder="At Home"
        />
      </div>
    </div>
  );
}
