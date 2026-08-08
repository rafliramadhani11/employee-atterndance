import { createColumnHelper } from "@tanstack/react-table";
import { DataTableFeatures } from "../data-table-features";
import { date } from "zod";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";

export type User = {
    id: string;
    name: string;
    email: string;
    created_at: string;
    updated_at: string;
};

const columnHelper = createColumnHelper<DataTableFeatures, User>();

export const columns = columnHelper.columns([
    columnHelper.accessor("name", {
        header: ({ column }) => {
            return (
                <div className="flex items-end  ">
                    Name
                    <Button
                        className="ml-2"
                        size="xs"
                        variant="outline"
                        onClick={() =>
                            column.toggleSorting(column.getIsSorted() === "asc")
                        }
                    >
                        <ArrowUpDown className="h-4 w-4" />
                    </Button>
                </div>
            );
        },
    }),

    columnHelper.accessor("email", {
        header: ({ column }) => {
            return (
                <div className="flex items-end">
                    Email
                    <Button
                        className="ml-2"
                        size="xs"
                        variant="outline"
                        onClick={() =>
                            column.toggleSorting(column.getIsSorted() === "asc")
                        }
                    >
                        <ArrowUpDown className="h-4 w-4" />
                    </Button>
                </div>
            );
        },
    }),

    columnHelper.accessor("created_at", {
        header: ({ column }) => {
            return (
                <div className="flex items-end">
                    Created At
                    <Button
                        className="ml-2"
                        size="xs"
                        variant="outline"
                        onClick={() =>
                            column.toggleSorting(column.getIsSorted() === "asc")
                        }
                    >
                        <ArrowUpDown className="h-4 w-4" />
                    </Button>
                </div>
            );
        },
        cell: (row) => {
            const dateVal = row.getValue();
            if (!dateVal) return "-";

            const date = new Date(dateVal);

            const tanggal = date.toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
            });

            const waktu = date.toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
            });

            return `${tanggal} ${waktu}`;
        },
    }),

    columnHelper.accessor("updated_at", {
        header: ({ column }) => {
            return (
                <div className="flex items-end ">
                    Updated At
                    <Button
                        className="ml-2"
                        size="xs"
                        variant="outline"
                        onClick={() =>
                            column.toggleSorting(column.getIsSorted() === "asc")
                        }
                    >
                        <ArrowUpDown className="h-4 w-4" />
                    </Button>
                </div>
            );
        },
        cell: (row) => {
            const dateVal = row.getValue();
            if (!dateVal) return "-";

            const date = new Date(dateVal);

            const tanggal = date.toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
            });

            const waktu = date.toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
            });

            return `${tanggal} ${waktu}`;
        },
    }),
]);
