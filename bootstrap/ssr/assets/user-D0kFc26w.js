import { n as cn, t as Button } from "./button-kwSuQHii.js";
import { r as Input } from "./wayfinder-DWR5gBF9.js";
import { t as index } from "./user-C0cB0u28.js";
import { t as AppHeader } from "./app-header-FSlp3Zwj.js";
import { t as Card } from "./card-DXWAeY9j.js";
import * as React$1 from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Home } from "lucide-react";
import { columnFilteringFeature, createFilteredRowModel, createPaginatedRowModel, flexRender, rowPaginationFeature, tableFeatures, useTable } from "@tanstack/react-table";
//#region resources/js/components/app/user/columns.tsx
var columns = [
	{
		accessorKey: "id",
		header: "#"
	},
	{
		accessorKey: "name",
		header: "Name"
	},
	{
		accessorKey: "email",
		header: "Email"
	},
	{
		accessorKey: "created_at",
		header: "Created At"
	},
	{
		accessorKey: "updated_at",
		header: "Updated At"
	}
];
//#endregion
//#region resources/js/components/ui/table.tsx
function Table({ className, ...props }) {
	return /* @__PURE__ */ jsx("div", {
		"data-slot": "table-container",
		className: "relative w-full overflow-x-auto",
		children: /* @__PURE__ */ jsx("table", {
			"data-slot": "table",
			className: cn("w-full caption-bottom text-sm", className),
			...props
		})
	});
}
function TableHeader({ className, ...props }) {
	return /* @__PURE__ */ jsx("thead", {
		"data-slot": "table-header",
		className: cn("[&_tr]:border-b", className),
		...props
	});
}
function TableBody({ className, ...props }) {
	return /* @__PURE__ */ jsx("tbody", {
		"data-slot": "table-body",
		className: cn("[&_tr:last-child]:border-0", className),
		...props
	});
}
function TableRow({ className, ...props }) {
	return /* @__PURE__ */ jsx("tr", {
		"data-slot": "table-row",
		className: cn("border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted", className),
		...props
	});
}
function TableHead({ className, ...props }) {
	return /* @__PURE__ */ jsx("th", {
		"data-slot": "table-head",
		className: cn("h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0", className),
		...props
	});
}
function TableCell({ className, ...props }) {
	return /* @__PURE__ */ jsx("td", {
		"data-slot": "table-cell",
		className: cn("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0", className),
		...props
	});
}
//#endregion
//#region resources/js/components/app/user/data-table.tsx
function DataTable({ columns, data }) {
	const [columnFilters, setColumnFilters] = React$1.useState([]);
	const table = useTable({
		data,
		columns,
		features: tableFeatures({
			columnFilteringFeature,
			rowPaginationFeature,
			filteredRowModel: createFilteredRowModel(),
			paginatedRowModel: createPaginatedRowModel()
		}),
		onColumnFiltersChange: setColumnFilters,
		state: { columnFilters }
	});
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx("div", {
			className: "flex items-center py-4",
			children: /* @__PURE__ */ jsx(Input, {
				placeholder: "Filter emails...",
				value: table.getColumn("email")?.getFilterValue() ?? "",
				onChange: (event) => table.getColumn("email")?.setFilterValue(event.target.value),
				className: "max-w-sm"
			})
		}),
		/* @__PURE__ */ jsx(Card, {
			className: "overflow-hidden ",
			children: /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: table.getHeaderGroups().map((headerGroup) => /* @__PURE__ */ jsx(TableRow, { children: headerGroup.headers.map((header) => {
				return /* @__PURE__ */ jsx(TableHead, {
					className: "px-4 py-2",
					children: header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())
				}, header.id);
			}) }, headerGroup.id)) }), /* @__PURE__ */ jsx(TableBody, { children: table.getRowModel().rows?.length ? table.getRowModel().rows.map((row) => /* @__PURE__ */ jsx(TableRow, {
				"data-state": row.getIsSelected() && "selected",
				children: row.getVisibleCells().map((cell) => /* @__PURE__ */ jsx(TableCell, {
					className: "px-4 py-2",
					children: flexRender(cell.column.columnDef.cell, cell.getContext())
				}, cell.id))
			}, row.id)) : /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, {
				colSpan: columns.length,
				className: "h-24 text-center",
				children: "No results."
			}) }) })] })
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "flex items-center justify-end space-x-2 py-4",
			children: [/* @__PURE__ */ jsx(Button, {
				variant: "outline",
				size: "sm",
				onClick: () => table.previousPage(),
				disabled: !table.getCanPreviousPage(),
				children: "Previous"
			}), /* @__PURE__ */ jsx(Button, {
				variant: "outline",
				size: "sm",
				onClick: () => table.nextPage(),
				disabled: !table.getCanNextPage(),
				children: "Next"
			})]
		})
	] });
}
//#endregion
//#region resources/js/components/app/user/user-table.tsx
function UserTable({ data }) {
	return /* @__PURE__ */ jsx("div", {
		className: "container mx-auto",
		children: /* @__PURE__ */ jsx(DataTable, {
			columns,
			data
		})
	});
}
//#endregion
//#region resources/js/pages/app/user/index.tsx
function Index({ users }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(AppHeader, { items: [{
		icon: Home,
		name: "Users",
		url: index.url()
	}] }), /* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx("div", {
		className: "flex flex-1 flex-col",
		children: /* @__PURE__ */ jsx("div", {
			className: "@container/main flex flex-1 flex-col gap-2",
			children: /* @__PURE__ */ jsx("div", {
				className: "flex flex-col gap-4 py-4 md:gap-6 md:py-6",
				children: /* @__PURE__ */ jsx("div", {
					className: "px-4 lg:px-6",
					children: /* @__PURE__ */ jsx(UserTable, { data: users })
				})
			})
		})
	}) })] });
}
//#endregion
export { Index as default };

//# sourceMappingURL=user-D0kFc26w.js.map