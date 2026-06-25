import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/data-table"

interface UserRow {
  id: string
  name: string
  email: string
  role: string
  status: string
  lastActive: string
  [key: string]: unknown
}

const usersData: UserRow[] = [
  { id: "U001", name: "John Doe", email: "john@example.com", role: "Admin", status: "Active", lastActive: "2024-06-23" },
  { id: "U002", name: "Jane Smith", email: "jane@example.com", role: "Editor", status: "Active", lastActive: "2024-06-22" },
  { id: "U003", name: "Sam Johnson", email: "sam@example.com", role: "Viewer", status: "Inactive", lastActive: "2024-06-15" },
  { id: "U004", name: "Alice Brown", email: "alice@example.com", role: "Editor", status: "Active", lastActive: "2024-06-21" },
  { id: "U005", name: "Bob Wilson", email: "bob@example.com", role: "Viewer", status: "Active", lastActive: "2024-06-19" },
  { id: "U006", name: "Carol Davis", email: "carol@example.com", role: "Admin", status: "Active", lastActive: "2024-06-18" },
  { id: "U007", name: "David Miller", email: "david@example.com", role: "Editor", status: "Inactive", lastActive: "2024-06-10" },
  { id: "U008", name: "Eva Garcia", email: "eva@example.com", role: "Viewer", status: "Active", lastActive: "2024-06-17" },
  { id: "U009", name: "Frank Lee", email: "frank@example.com", role: "Editor", status: "Active", lastActive: "2024-06-16" },
  { id: "U010", name: "Grace Kim", email: "grace@example.com", role: "Admin", status: "Active", lastActive: "2024-06-14" },
  { id: "U011", name: "Henry Chen", email: "henry@example.com", role: "Viewer", status: "Inactive", lastActive: "2024-06-05" },
  { id: "U012", name: "Iris Wang", email: "iris@example.com", role: "Editor", status: "Active", lastActive: "2024-06-12" },
]

const userColumns: DataTableColumn<UserRow>[] = [
  { key: "name", label: "Name", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "role", label: "Role", sortable: true },
  { key: "status", label: "Status", sortable: true },
  { key: "lastActive", label: "Last Active", sortable: true },
]

export default function UsersPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Users</h1>
        <p className="text-sm text-muted-foreground">
          Manage your team members and their account permissions.
        </p>
      </div>
      <DataTable<UserRow>
        columns={userColumns}
        rows={usersData}
        searchable
        searchPlaceholder="Search users..."
        pageSize={10}
      />
    </div>
  )
}