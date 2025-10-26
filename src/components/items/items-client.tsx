"use client";

import { formatDistanceToNow } from "date-fns";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button, buttonClasses } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { ItemInput, itemInputSchema } from "@/lib/validations/item";

export interface SerializableItem {
  id: string;
  title: string;
  description?: string | null;
  createdAt: string;
  updatedAt: string;
}

interface ItemsClientProps {
  items: SerializableItem[];
}

type Status = {
  type: "success" | "error";
  message: string;
};

export function ItemsClient({ items: initialItems }: ItemsClientProps) {
  const router = useRouter();
  const [items, setItems] = useState<SerializableItem[]>(initialItems);
  const [editingItem, setEditingItem] = useState<SerializableItem | null>(null);
  const [status, setStatus] = useState<Status | null>(null);
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);

  const createForm = useForm<ItemInput>({
    resolver: zodResolver(itemInputSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const updateForm = useForm<ItemInput>({
    resolver: zodResolver(itemInputSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  useEffect(() => {
    if (editingItem) {
      updateForm.reset({
        title: editingItem.title,
        description: editingItem.description ?? "",
      });
    }
  }, [editingItem, updateForm]);

  const sortedItems = useMemo(
    () =>
      [...items].sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [items],
  );

  const handleCreate = async (values: ItemInput) => {
    setStatus(null);
    const response = await fetch("/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => null);
      setStatus({
        type: "error",
        message: payload?.error ?? "Unable to create item.",
      });
      return;
    }

    const data = (await response.json()) as { item: SerializableItem };
    setItems((prev) => [data.item, ...prev]);
    createForm.reset();
    setStatus({ type: "success", message: "Item created successfully." });
    router.refresh();
  };

  const handleUpdate = async (values: ItemInput) => {
    if (!editingItem) return;

    setStatus(null);
    const response = await fetch(`/api/items/${editingItem.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => null);
      setStatus({
        type: "error",
        message: payload?.error ?? "Unable to update item.",
      });
      return;
    }

    const data = (await response.json()) as { item: SerializableItem };
    setItems((prev) => prev.map((item) => (item.id === data.item.id ? data.item : item)));
    setEditingItem(null);
    setStatus({ type: "success", message: "Item updated successfully." });
    router.refresh();
  };

  const handleDelete = async (id: string) => {
    setStatus(null);
    setIsDeletingId(id);

    try {
      const response = await fetch(`/api/items/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        setStatus({
          type: "error",
          message: payload?.error ?? "Unable to delete item.",
        });
        return;
      }

      setItems((prev) => prev.filter((item) => item.id !== id));
      setStatus({ type: "success", message: "Item deleted successfully." });
      router.refresh();
    } finally {
      setIsDeletingId(null);
    }
  };

  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
        <div className="space-y-4">
          <header>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
              Create a new item
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-300">
              Items are scoped to your user account. Validation is handled with Zod on the client and the API.
            </p>
          </header>
          <form className="space-y-4" onSubmit={createForm.handleSubmit(handleCreate)} noValidate>
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="Quarterly planning"
                error={Boolean(createForm.formState.errors.title)}
                {...createForm.register("title")}
              />
              {createForm.formState.errors.title ? (
                <p className="text-sm text-red-500">{createForm.formState.errors.title.message}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                rows={3}
                placeholder="Capture details, goals, or notes..."
                error={Boolean(createForm.formState.errors.description)}
                {...createForm.register("description")}
              />
              {createForm.formState.errors.description ? (
                <p className="text-sm text-red-500">
                  {createForm.formState.errors.description.message}
                </p>
              ) : null}
            </div>
            <Button type="submit" disabled={createForm.formState.isSubmitting}>
              {createForm.formState.isSubmitting ? "Saving..." : "Save item"}
            </Button>
          </form>
        </div>
      </section>

      <section className="space-y-4">
        <header>
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
            Your items
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-300">
            Edit or delete your items. All operations call secure route handlers that enforce ownership.
          </p>
        </header>
        {status ? (
          <div
            className={cn(
              "rounded-md border px-4 py-2 text-sm",
              status.type === "success"
                ? "border-green-400/60 bg-green-50 text-green-700 dark:border-green-400/40 dark:bg-green-900/40 dark:text-green-200"
                : "border-red-500/60 bg-red-50 text-red-600 dark:border-red-500/40 dark:bg-red-900/40 dark:text-red-300",
            )}
          >
            {status.message}
          </div>
        ) : null}
        <div className="space-y-4">
          {sortedItems.length === 0 ? (
            <p className="rounded-xl border border-dashed border-neutral-300 p-6 text-sm text-neutral-500 dark:border-neutral-700">
              You haven&apos;t created any items yet.
            </p>
          ) : (
            sortedItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
                      {item.title}
                    </h3>
                    {item.description ? (
                      <p className="text-sm text-neutral-600 dark:text-neutral-300">{item.description}</p>
                    ) : null}
                    <p className="mt-2 text-xs text-neutral-500">
                      Updated {formatDistanceToNow(new Date(item.updatedAt), { addSuffix: true })}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className={buttonClasses({ variant: "ghost", size: "sm" })}
                      onClick={() => setEditingItem(item)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className={buttonClasses({ variant: "destructive", size: "sm" })}
                      onClick={() => handleDelete(item.id)}
                      disabled={isDeletingId === item.id}
                    >
                      {isDeletingId === item.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>

                {editingItem?.id === item.id ? (
                  <form
                    className="mt-4 space-y-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900"
                    onSubmit={updateForm.handleSubmit(handleUpdate)}
                    noValidate
                  >
                    <div className="space-y-2">
                      <Label htmlFor={`edit-title-${item.id}`}>Title</Label>
                      <Input
                        id={`edit-title-${item.id}`}
                        error={Boolean(updateForm.formState.errors.title)}
                        {...updateForm.register("title")}
                      />
                      {updateForm.formState.errors.title ? (
                        <p className="text-sm text-red-500">
                          {updateForm.formState.errors.title.message}
                        </p>
                      ) : null}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`edit-description-${item.id}`}>Description</Label>
                      <Textarea
                        id={`edit-description-${item.id}`}
                        rows={3}
                        error={Boolean(updateForm.formState.errors.description)}
                        {...updateForm.register("description")}
                      />
                      {updateForm.formState.errors.description ? (
                        <p className="text-sm text-red-500">
                          {updateForm.formState.errors.description.message}
                        </p>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-3">
                      <Button type="submit" size="sm" disabled={updateForm.formState.isSubmitting}>
                        {updateForm.formState.isSubmitting ? "Updating..." : "Update"}
                      </Button>
                      <button
                        type="button"
                        className={buttonClasses({ variant: "ghost", size: "sm" })}
                        onClick={() => setEditingItem(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : null}
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
