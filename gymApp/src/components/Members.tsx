// gymApp/src/components/Members.tsx
import * as React from "react";
import axios from "axios";

// Dialog for edit/add pop-up
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Alert Dialog Import
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

// columnDef Import
import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type SortingState,
  useReactTable,
  type VisibilityState,
} from "@tanstack/react-table";

import {
  ArrowUpDown,
  MoreHorizontal,
  Plus,
  Pencil,
  Trash2,
  PhoneForwarded,
} from "lucide-react";

import { Button } from "@/components/ui/button";

// DropDownMenu Import
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Input } from "@/components/ui/input";

// Table import
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { MembersDetails } from "./UtilsData/MembersData";
import { sendWhatsAppMessage } from "./UtilsData/WhatsAppIntegration";
import {
  addDaysISO,
  daysBetweenISO,
  isoToNumber,
  numberToISO,
} from "./UtilsData/DatesIso";

export type Members = {
  id: string;
  Member: string;
  contact: number;
  payment: number;
  actions: "Activate" | "Due" | "Paid";
  joinDate: number;
  endDate?: number;
};

const Members = () => {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [deleteId, setDeleteId] = React.useState<string | null>(null);
  const [data, setData] = React.useState<Members[]>(MembersDetails);
  const [editMember, setEditMember] = React.useState<Members | null>(null);
  const [addMemberOpen, setAddMemberOpen] = React.useState(false);

  const [formError, setFormError] = React.useState("");

  const [form, setForm] = React.useState({
    Member: "",
    contact: "",
    payment: "",
    actions: "Activate" as Members["actions"],
    joinDate: "",
    endDate: "",
  });

    /* ---------------- Fetch Members from backend ---------------- */
  React.useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get("http://localhost:3000/admin/users", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        const members = res.data.users.map((u: any) => ({
          id: u._id,
          Member: u.name,
          contact: u.whatsappNumber,
          payment: u.paymentHistory?.[0]?.amount ?? 0,
          actions:
            u.paymentStatus === "overdue"
              ? "Due"
              : u.paymentStatus === "paid"
              ? "Paid"
              : "Activate",
          joinDate: u.paymentHistory?.[0]?.fromDate
            ? new Date(u.paymentHistory[0].fromDate).getTime()
            : Date.now(),
          endDate: u.paymentDueDate
            ? new Date(u.paymentDueDate).getTime()
            : undefined,
        }));

        setData(members);
      } catch (err) {
        console.error("Error fetching members:", err);
      }
    };
    fetchMembers();
  }, []);


  /* ---------------- Edit Member effect ---------------- */
  React.useEffect(() => {
    if (editMember) {
      const joinISO = numberToISO(editMember.joinDate);
      const endISO =
        editMember.endDate && editMember.endDate > 0
          ? numberToISO(editMember.endDate)
          : addDaysISO(joinISO, 30);

      setForm({
        Member: editMember.Member,
        contact: String(editMember.contact),
        payment: String(editMember.payment),
        actions: editMember.actions ?? "Activate",
        joinDate: joinISO,
        endDate: endISO,
      });
      setFormError("");
    }
  }, [editMember]);

  /* ---------------- Save or Update Member ---------------- */
  const saveHandle = (): boolean => {
    setFormError("");

    const { joinDate, endDate } = form;
    if (!joinDate || !endDate) {
      setFormError("Please provide both Join Date and Next Payment Date.");
      return false;
    }

    const diff = daysBetweenISO(joinDate, endDate);
    if (diff === null || diff !== 30) {
      setFormError(
        "Next Payment Date must be exactly 30 days after Join Date."
      );
      return false;
    }

    const joinNum = isoToNumber(joinDate);
    const endNum = isoToNumber(endDate);
    if (joinNum === null || endNum === null) {
      setFormError("Date conversion error.");
      return false;
    }

    if (editMember) {
      const Updated: Members = {
        ...editMember,
        Member: form.Member,
        contact: Number(form.contact),
        payment: Number(form.payment),
        actions: form.actions as Members["actions"],
        joinDate: joinNum,
        endDate: endNum,
      };
      setData((data) => data.map((m) => (m.id === Updated.id ? Updated : m)));
      setEditMember(null);
    } else {
      const newMember: Members = {
        id: String(Date.now()),
        Member: form.Member,
        contact: Number(form.contact),
        payment: Number(form.payment),
        actions: form.actions as Members["actions"],
        joinDate: joinNum,
        endDate: endNum,
      };
      setData((data) => [...data, newMember]);
      setAddMemberOpen(false);
    }

    return true;
  };

  /* ---------------- Delete Member ---------------- */
  const handleDelete = (id: string) => {
    setData((data) => data.filter((member) => member.id !== id));
  };

  const memberName = data.find((mem) => mem.id === deleteId)?.Member;

  /* ---------------- Table Columns ---------------- */
  const columns: ColumnDef<Members, any>[] = [
    {
      accessorKey: "Member",
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="font-bold text-blue-500"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Member <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => {
        const joinDate = row.original.joinDate;
        const member = row.getValue<any>("Member");
        const stringDate = String(joinDate).padStart(8, "0");
        const formDate = `${stringDate.slice(0, 4)}/${stringDate.slice(
          4,
          6
        )}/${stringDate.slice(6, 8)}`;

        return (
          <div>
            <div className="text-center first-letter-captial">{member}</div>
            <div className="text-center text-[10px] text-gray-500">
              Joined at : {formDate}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "contact",
      header: "Contact",
      cell: ({ row }) => (
        <div className=" flex items-center justify-center gap-3">
          <PhoneForwarded className="h-4 w-auto" />
          <div className="text-center">{row.getValue("contact")}</div>
        </div>
      ),
    },
    {
      accessorKey: "payment",
      header: () => <div className="text-right">Payment</div>,
      cell: ({ row }) => {
        const amount = row.getValue<number>("payment");
        return (
          <div className="text-end pr-2 font-medium">
            ₹{amount.toLocaleString()}
          </div>
        );
      },
    },
    {
      accessorKey: "actions",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue<"Activate" | "Due" | "Paid">("actions");
        const bgColor =
          status === "Activate"
            ? "bg-blue-200 text-[10px] rounded-xl font-bold text-blue-600"
            : status === "Due"
            ? "bg-red-200 text-[10px] rounded-xl font-bold text-red-600"
            : "bg-green-200 text-[10px] rounded-xl font-bold text-green-600";

        return (
          <div className="flex justify-center">
            <span className={`inline-block px-2 py-1 ${bgColor}`}>
              {status}
            </span>
          </div>
        );
      },
    },
    {
      id: "sendMessage",
      header: "Message",
      cell: ({ row }) => {
        const member = row.original;
        const isDue = member.actions === "Due";
        const [sent, setSent] = React.useState(false);

        return (
          <div className="flex justify-center">
            <Button
              size="sm"
              disabled={!isDue}
              className={`font-bold text-[12px] cursor-pointer ${
                sent
                  ? "bg-gray-300 text-green-700 hover:bg-gray-300"
                  : isDue
                  ? "bg-red-500 text-white hover:bg-red-600"
                  : "bg-gray-200 text-gray-500"
              }`}
              onClick={() => {
                if (!isDue) return;
                sendWhatsAppMessage(member);
                console.log(`Send message to ${member.Member}`);
                setSent(true);
              }}
            >
              {sent ? "Message Sent" : "Send Message"}
            </Button>
          </div>
        );
      },
    },
    {
      id: "actionMenu",
      header: "Actions",
      enableHiding: false,
      cell: ({ row }) => {
        const member = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-full p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setEditMember(member)}>
                <Pencil /> Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setDeleteId(member.id)}>
                <Trash2 /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const table = useReactTable<Members>({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full flex flex-col gap-5 max-w-6xl mx-auto p-5">
      {/* Header */}
      <div>
        <h2 className="text-2xl text-orange-400 font-bold">Members</h2>
        <p className="">Manage your gym members and their subscriptions</p>
      </div>

      {/* Search + Add */}
      <div className="flex items-center justify-between py-4 gap-3">
        <Input
          placeholder="Search Members here"
          value={(table.getColumn("Member")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("Member")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />

        {/* Add Member Dialog */}
        <Dialog open={addMemberOpen} onOpenChange={setAddMemberOpen}>
          <DialogTrigger asChild>
            <Button className="bg-orange-400 cursor-pointer hover:bg-orange-400">
              <Plus /> Add Member
            </Button>
          </DialogTrigger>

          <DialogContent className="w-full max-w-5xl md:max-w-4xl sm:max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-orange-400">
                Add New Member
              </DialogTitle>
              <DialogDescription>
                Fill in the details of the new member and click Save.
              </DialogDescription>
            </DialogHeader>

            {formError && (
              <div className="text-sm text-red-600 mb-2">{formError}</div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              <div className="flex flex-col gap-7">
                <div className="grid gap-3">
                  <Label htmlFor="add-name">Name</Label>
                  <Input
                    id="add-name"
                    type="text"
                    placeholder="Enter Name"
                    value={form.Member}
                    onChange={(e) =>
                      setForm({ ...form, Member: e.target.value })
                    }
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="add-join">Join Date</Label>
                  <Input
                    id="add-join"
                    type="date"
                    value={form.joinDate}
                    onChange={(e) => {
                      const newJoin = e.target.value;
                      const autoEnd = addDaysISO(newJoin, 30);
                      setForm({ ...form, joinDate: newJoin, endDate: autoEnd });
                      setFormError("");
                    }}
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="add-amount">Monthly Amount (₹)</Label>
                  <Input
                    id="add-amount"
                    type="text"
                    placeholder="Amount"
                    value={form.payment}
                    onChange={(e) =>
                      setForm({ ...form, payment: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="flex flex-col gap-7">
                <div className="grid gap-3">
                  <Label htmlFor="add-phone">Phone Number</Label>
                  <Input
                    id="add-phone"
                    type="tel"
                    placeholder="Phone Number"
                    value={form.contact}
                    onChange={(e) =>
                      setForm({ ...form, contact: e.target.value })
                    }
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="add-next-payment">Next Payment Date</Label>
                  <Input
                    id="add-next-payment"
                    type="date"
                    value={form.endDate}
                    onChange={(e) =>
                      setForm({ ...form, endDate: e.target.value })
                    }
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="add-status">Status</Label>
                  <Select
                    value={form.actions}
                    onValueChange={(value) =>
                      setForm({ ...form, actions: value as Members["actions"] })
                    }
                  >
                    <SelectTrigger id="add-status" className="w-full">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Activate">Activate</SelectItem>
                      <SelectItem value="Paid">Paid</SelectItem>
                      <SelectItem value="Due">Due</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <DialogFooter className="mt-6">
              <Button
                type="button"
                onClick={() => saveHandle()}
                className="bg-orange-400 cursor-pointer hover:bg-orange-400 text-white"
              >
                Save Member
              </Button>
              <DialogClose asChild>
                <Button variant="outline" className="cursor-pointer">
                  Cancel
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="text-center font-bold text-blue-500"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Delete AlertDialog */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you Sure want to Delete?</AlertDialogTitle>
            <AlertDialogDescription>
              {`This action cannot be undone. This will permanently delete the ${memberName}'s information.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              className="cursor-pointer bg-orange-400 hover:bg-orange-400"
              onClick={() => {
                if (deleteId) handleDelete(deleteId);
                setDeleteId(null);
              }}
            >
              <Trash2 /> Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Edit Member Dialog */}
      <Dialog
        open={!!editMember}
        onOpenChange={(open) => !open && setEditMember(null)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveHandle();
          }}
        >
          <DialogContent className="w-full max-w-5xl md:max-w-4xl sm:max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-orange-400">{`Edit ${
                editMember?.Member ?? ""
              } profile`}</DialogTitle>
              <DialogDescription>{`Make changes ${
                editMember?.Member ?? ""
              } here. Click save when you are done.`}</DialogDescription>
            </DialogHeader>

            {formError && (
              <div className="text-sm text-red-600 mb-2">{formError}</div>
            )}

            {/* form inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              <div className="flex flex-col gap-7">
                <div className="grid gap-3">
                  <Label htmlFor="edit-name">Name</Label>
                  <Input
                    id="edit-name"
                    type="text"
                    placeholder="Enter Name"
                    value={form.Member}
                    onChange={(e) =>
                      setForm({ ...form, Member: e.target.value })
                    }
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="edit-join">Join Date</Label>
                  <Input
                    id="edit-join"
                    type="date"
                    value={form.joinDate}
                    onChange={(e) => {
                      const newJoin = e.target.value;
                      const autoEnd = addDaysISO(newJoin, 30);
                      setForm({ ...form, joinDate: newJoin, endDate: autoEnd });
                      setFormError("");
                    }}
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="edit-amount">Monthly Amount (₹)</Label>
                  <Input
                    id="edit-amount"
                    type="text"
                    placeholder="Amount"
                    value={form.payment}
                    onChange={(e) =>
                      setForm({ ...form, payment: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="flex flex-col gap-7">
                <div className="grid gap-3">
                  <Label htmlFor="edit-phone">Phone Number</Label>
                  <Input
                    id="edit-phone"
                    type="tel"
                    placeholder="Phone Number"
                    value={form.contact}
                    onChange={(e) =>
                      setForm({ ...form, contact: e.target.value })
                    }
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="edit-next-payment">Next Payment Date</Label>
                  <Input
                    id="edit-next-payment"
                    type="date"
                    value={form.endDate}
                    onChange={(e) =>
                      setForm({ ...form, endDate: e.target.value })
                    }
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="edit-status">Status</Label>
                  <Select
                    value={form.actions}
                    onValueChange={(value) =>
                      setForm({ ...form, actions: value as Members["actions"] })
                    }
                  >
                    <SelectTrigger id="edit-status" className="w-full">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Activate">Activate</SelectItem>
                      <SelectItem value="Paid">Paid</SelectItem>
                      <SelectItem value="due">due</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <DialogFooter className="mt-6">
              <Button
                type="button"
                onClick={() => saveHandle()}
                className="bg-orange-400 cursor-pointer hover:bg-orange-400 text-white"
              >
                Save changes
              </Button>
              <DialogClose asChild>
                <Button variant="outline" className="cursor-pointer">
                  Cancel
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </div>
  );
};

export default Members;
