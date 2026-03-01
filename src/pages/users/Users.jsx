import React, { useEffect, useState } from "react";
import DataTable from "../../components/DataTable";
import { createColumnHelper } from "@tanstack/react-table";
import {
  useEditLeadsMutation,
  useGetUsersListMutation,
} from "../../features/UserSlice";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import RegisterUser from "./RegisterUser";
import {
  useDeleteUsersMutation,
  useGetPermissionsMutation,
  useRegisterMutation,
  useToggleUserMutation,
} from "../../features/auth/AuthApiSlice";

const Users = () => {
  const [register, { isLoading: addLeadLoads }] = useRegisterMutation();
  const [toggleUser, { isLoading: toggleLoads }] = useToggleUserMutation();
  const [getUsers, { isLoading: userLoads }] = useGetUsersListMutation();
  const [getPermission, { isLoading: permLoads }] = useGetPermissionsMutation();
  const [editLeads, { isLoading: editLoad }] = useEditLeadsMutation();
  const [deleteUsers, { isLoading: deleteLoad }] = useDeleteUsersMutation();
  const columnHelper = createColumnHelper();
  const [currPage, setCurrPage] = useState(0);
  const [userData, setUserData] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = useState();

  const [isPop, setIsPop] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const handleUserData = async () => {
    try {
      const res = await getUsers();
      //   console.log(res);
      setUserData(res?.data?.data);
    } catch (error) {
      console.log(error);
    }
  };
  const handlePermissionData = async () => {
    try {
      const res = await getPermission();
      setPermissions(res?.data?.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleToggle = async (rowId, isActive) => {
    try {
      console.log(rowId); // example: 15
      console.log(isActive); // true or false
      const res = await toggleUser(rowId);
      handleUserData();
    } catch (error) {
      console.log(error)
    }
  };
  const handleEdit = (value) => {
    setIsPop(true);
    setIsEdit(true);
    console.log(value);
    setSelectedRow(value);
  };
  const handleDelete = async (value) => {
    try {
      console.log(value?.id);
      const res = await deleteUsers(value?.id);
      handleUserData();
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleUserData();
    handlePermissionData();
  }, []);

  const columns = [
    columnHelper.accessor("full_name", {
      header: () => "Name",
      cell: (info) => {
        const row = info.row.original;
        return (
          <div
            onClick={() => {
              handleEdit(row);
            }}
          >
            <span className="text-[#2563eb] cursor-pointer">
              {info.getValue() ? info.getValue() : "-"}
            </span>
          </div>
        );
      },
    }),
    columnHelper.accessor("username", {
      header: () => "User Name",
      cell: (info) => {
        return (
          <div>
            <span className="">{info.getValue() ? info.getValue() : "-"}</span>
          </div>
        );
      },
    }),
    columnHelper.accessor("email", {
      header: () => "email",
      cell: (info) => {
        return (
          <div>
            <span className="">{info.getValue() ? info.getValue() : "-"}</span>
          </div>
        );
      },
    }),
    columnHelper.accessor("dept_id", {
      header: () => "Department",
      cell: (info) => {
        return (
          <div>
            <span className="">{info.getValue() ? info.getValue() : "-"}</span>
          </div>
        );
      },
    }),
    columnHelper.accessor("is_active", {
      header: () => "AssignTo",
      cell: (info) => {
        const row = info.row.original; // Access the original row data
        return (
          <div className="flex items-center gap-4">
            <div className="w-[100px]">
              <label className="relative inline-flex items-center cursor-pointer">
                {/* <input type="checkbox" value="" class="sr-only peer"/> */}
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={info.getValue()} // current value from table
                  onChange={(e) => {
                    const isActive = e.target.checked;
                    handleToggle(row.id, isActive);
                  }}
                />
                <div className="w-9 h-5 bg-gray-200 hover:bg-gray-300 peer-focus:outline-0 peer-focus:ring-transparent rounded-full peer transition-all ease-in-out duration-500 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600 hover:peer-checked:bg-indigo-700"></div>
              </label>
            </div>
          </div>
        );
      },
    }),
    columnHelper.accessor("id", {
      header: () => "Actions",
      cell: (info) => {
        const row = info.row.original; // Access the original row data
        return (
          <div className="flex gap-4">
            <div>
              <button
                onClick={() => {
                  handleDelete(row);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        );
      },
    }),
  ];

  const schema = Yup.object({
    username: Yup.string().required("Username is required"),
    email: Yup.string().required("Email is required"),
    full_name: Yup.string().required("Full Name is required"),
    password: Yup.string().required("Password is required"),
  });

  const handleSubmit = async (values) => {
    if (isEdit) {
      try {
        const res = await editLeads(values);
        // const res = await editLeads(values?.id,values);
        setIsPop(false);
        setIsEdit(false);
        handleUserData();
        // if (res?.data?.statusCode === "101") {
        //   // handleToast("success", "Details Submitted Successfully");
        // } else {
        //   // handleToast("error", res?.data?.statusDescription);
        // }
      } catch (error) {
        console.log(error);
      }
    } else {
      try {
        const formattedValues = {
          ...values,
          permissions: values.permissions.map((p) => p.id),
        };
        console.log(formattedValues);
        const res = await register(formattedValues);
        setIsPop(false);
        setIsEdit(false);
        handleUserData();
        // if (res?.data?.statusCode === "101") {
        //   // handleToast("success", "Details Submitted Successfully");
        // } else {
        //   // handleToast("error", res?.data?.statusDescription);
        // }
      } catch (error) {
        console.log(error);
      }
    }
  };

  const handleNo = () => {
    setIsPop(false);
    setIsEdit(false);
  };

  return (
    <div>
      <RegisterUser
        onClose={handleNo}
        visible={isPop}
        clickOutside={false}
        schema={schema}
        handleSubmits={handleSubmit}
        isEdit={isEdit}
        editData={selectedRow}
        permissions={permissions}
      />
      <div className="flex justify-between">
        <h2>Sales Leads Database</h2>
        <div className="w-[150px]">
          <button className="btn  h-8" onClick={() => setIsPop(true)}>
            + Add User
          </button>
        </div>
      </div>
      <div>
        {userLoads ? (
          <div>loading</div>
        ) : (
          <DataTable
            // fetchNextPage={fetchNextPage}
            columns={columns}
            data={userData}
            currPage={currPage}
            setCurrPage={setCurrPage}
            searchPlaceHolder={"Search by company, owner, project code..."}
          />
        )}
      </div>
    </div>
  );
};

export default Users;
