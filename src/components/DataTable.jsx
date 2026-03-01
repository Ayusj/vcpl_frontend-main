import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import React, { useEffect, useRef, useState } from "react";

const DataTable = ({
  data,
  columns,
  currPage,
  setCurrPage,
  fetchNextPage,
  searchPlaceHolder,
}) => {
  const [tableData, setTableData] = useState([...data]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);
  const [filter, setFilter] = useState({});
  const [lastFetchedPage, setLastFetchedPage] = useState(1);
  const tableRef = useRef(null);

  const table = useReactTable({
    data: tableData,
    columns,
    state: {
      sorting: sorting,
      globalFilter,
    },
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  useEffect(() => {
    // set initial filter
    initFilter();
  }, []);

  useEffect(() => {
    const filteredData = filterData(data, filter);
    setTableData(filteredData);
  }, [filter]);

  function previousPage() {
    if (currPage > 0) {
      table.previousPage();
      setCurrPage(currPage - 1);
    }
  }

  function nextPage() {
    if (table.getCanNextPage()) {
      table.nextPage();
      setCurrPage(currPage + 1);
    } else {
      setLastFetchedPage(lastFetchedPage + 1);
    }
  }

  function handleFilterReset() {
    setGlobalFilter("");
    initFilter();
  }

  // get distinct values from table data
  function getDistinctValuesArray(data) {
    const distinctValuesArray = [];

    columns.forEach((el) => {
      const values = data.map((item) => item[el.accessorKey]);
      const header = el.header();
      const key = el.accessorKey;
      // Get values for the current header
      const uniqueValues = [...new Set(values)]; // Get unique values
      distinctValuesArray.push({ key, header: header, values: uniqueValues });
    });

    return distinctValuesArray;
  }

  // To filter data table based on columns
  function filterData(table, filters) {
    // Check if all filter arrays are empty
    const allFiltersEmpty = Object.values(filters).every(
      (values) => values.length === 0,
    );

    if (allFiltersEmpty) {
      return table; // Return all data if all filter arrays are empty
    }

    return table.filter((item) => {
      for (const [key, value] of Object.entries(filters)) {
        // Check if the filter value array is not empty
        if (value.length !== 0) {
          // Filter table data
          const itemValue = item[key].toString();
          if (!value.includes(itemValue)) {
            return false; // Exclude the item if it doesn't match the filter
          }
        }
      }
      return true; // Include the item if it matches all filters
    });
  }

  function initFilter() {
    const uniqueValues = getDistinctValuesArray(data);
    let newFilter = {};
    table.getHeaderGroups().forEach((headerGroup) => {
      headerGroup.headers.forEach((header) => {
        uniqueValues.map((el) => {
          if (el.header === header.id) {
            newFilter = { ...newFilter, [header.id]: [] };
          }
        });
      });
    });
    table.setPageIndex(0);
    setCurrPage(0);
    setFilter(newFilter);
  }

  const handleSelectCase = (caseData) => {
    setSelectedCase(caseData);
    setIsPop(true);
  };

  return (
    <>
      <div className="mx-auto mb-8">
        {/* Header */}
        <div className="mb-8">
          {/* Search Input */}
          <div className="max-w-[500px] flex items-center gap-1 inp">
            <input
              value={globalFilter ?? ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="w-100"
              placeholder={searchPlaceHolder}
            />
            {globalFilter && (
              <button className="" onClick={handleFilterReset}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4.99805 5.00244L10.998 11.002"
                    stroke="#AAAAAA"
                    strokeWidth="1.45866"
                    strokeLinecap="round"
                  />
                  <path
                    d="M5 11L11 5"
                    stroke="#AAAAAA"
                    strokeWidth="1.45866"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="p-0">
            <table className="" ref={tableRef}>
              {/* Table Header */}
              <thead className="font-bold">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        onClick={header.column.getToggleSortingHandler()}
                        className=""
                      >
                        {header.isPlaceholder ? null : (
                          <div className="flex items-center justify-between">
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                          </div>
                        )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody className="">
                {table.getRowModel().rows.length ? (
                  <>
                    {/* Multiselect Filter */}

                    {/* Table Data */}
                    {table.getRowModel().rows.map((row) => (
                      <tr
                        key={row.id}
                        className={``}
                        // onClick={() => handleSelectCase(row.original)}
                      >
                        {row.getVisibleCells().map((cell) => (
                          <td key={cell.id} className="text-nowrap">
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext(),
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </>
                ) : (
                  <>
                    <tr className="text-center">
                      <td colSpan={12}>No Records Found!</td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* pagination */}
        <div className="flex flex-col sm:px-2 sm:flex-row items-center py-4 justify-end gap-2 rounded-b-lg">
          <div className="flex gap-2">
            {/* Previous page */}
            <button
              name="previousPage"
              onClick={previousPage}
              disabled={!table.getCanPreviousPage()}
              className="rounded-full p-1 disabled:opacity-30"
            >
              {"<"}
            </button>

            {/* Page info */}
            <span className="flex items-center gap-1">
              <div>Page</div>
              <strong>
                {/* Current page */}
                {table.getState().pagination.pageIndex + 1} of{" "}
                {/* Total page */}
                {table.getPageCount()}
              </strong>
            </span>

            {/* Next Page */}
            <button
              name="nextPage"
              onClick={nextPage}
              disabled={!table.getCanNextPage()}
              className="rounded-full p-1 disabled:opacity-30"
            >
              {">"}
            </button>
          </div>

          <select
            value={table.getState().pagination.pageSize}
            onChange={(e) => {
              table.setPageSize(Number(e.target.value));
            }}
            aria-label="select page"
            className="w-[60px] bg-transparent"
          >
            {[5, 10, 20, 30, 50].map((pageSize) => (
              <option key={pageSize} value={pageSize}>
                {pageSize}
              </option>
            ))}
          </select>
        </div>
      </div>
    </>
  );
};

export default DataTable;
