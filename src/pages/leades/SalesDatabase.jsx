import React, { useEffect, useState } from "react";
import DataTable from "../../components/DataTable";
import { createColumnHelper } from "@tanstack/react-table";
import { useAddLeadsMutation, useAssignLeadsMutation, useDeleteLeadsMutation, useEditLeadsMutation, useGetLeadsMutation, useGetUsersListMutation } from "../../features/UserSlice";
import { useNavigate } from "react-router-dom";
import * as Yup from 'yup';
import NewLeads from "./NewLeads";

const SalesDatabase = () => {
  const [addLeads, { isLoading: addLeadLoads }] = useAddLeadsMutation();
  const [getUsers, { isLoading: userLoads }] = useGetUsersListMutation();
  // assigned_to: null;
  // company_name: "Monat`e` SS";
  // created_at: "2026-02-25T15:27:29.770656Z";
  // created_by: null;
  // email: null;
  // founding_year: null;
  // funding_status: null;
  // id: 108;
  // location: null;
  // notes: "25-02-2026 : \nSunscreen / 50gm \n\nPlease give this to your research and development team\nFormulation \nOrganic Filters (Primary Shield)\n\t•\tDiethylamino Hydroxybenzoyl Hexyl Benzoate (Uvinul A Plus) — 4–5%\n\t•\tEthylhexyl Triazone (Uvinul T150) — 3–4%\n\t•\tBis-Ethylhexyloxyphenol Methoxyphenyl Triazine (Tinosorb S) — 5–6%\n\t•\tMethylene Bis-Benzotriazolyl Tetramethylbutylphenol (Tinosorb M dispersion) — 6–8%\n\nMineral Micro-Dose (Luxury Soft Focus)\n\nUse ONLY coated grades:\n\t•\tZinc Oxide (triethoxycaprylylsilane coated) — 2–3%\n\t•\tTitanium Dioxide (alumina/silica coated) — 1–2%\n\n👉 Purpose:\n\t•\tBlue-light scatter\n\t•\tSkin blurring effect\n\t•\t“Hybrid encapsulated protection” marketing claim\n\n⸻\n\n✨ 2️⃣ ELITE OIL PHASE \n\nTell chemist: No heavy emollients, only fast esters + smart silicones.\n\t•\tDibutyl Adipate — 7%\n\t•\tC12-15 Alkyl Benzoate — 6%\n\t•\tCoco-Caprylate/Caprate — 5%\n\t•\tIsoamyl Laurate — 2%\n\t•\tCaprylyl Methicone — 3%\n\t•\tHydrogenated Lecithin — 0.5%\n\n👉 layered ester system = glass-skin slip.\n\n⸻\n\n🧬 3️⃣ WATER PHASE — BARRIER REPAIR COMPLEX\n\nCore Hydration\n\t•\tAqua — qs\n\t•\tButylene Glycol — 4%\n\t•\tPropanediol — 3%\n\t•\tSodium Hyaluronate — 0.2%\n\t•\tPanthenol — 1%\n\nBrightening + Barrier\n\t•\tNiacinamide — 4%\n\t•\tLactobacillus Ferment Lysate — 1%\n\nCERAMIDE LAMELLAR COMPLEX\n\nUse pre-blend if possible:\n\t•\tCeramide NP — 0.1%\n\t•\tCeramide AP — 0.05%\n\t•\tCeramide EOP — 0.05%\n\t•\tCholesterol — 0.2%\n\t•\tFree Fatty Acid — 0.3%\n\n👉 Instruction to R&D:\n“Create lamellar liquid crystal structure for barrier claim.”\n\n⸻\n\n🧪 4️⃣ EMULSIFICATION SYSTEM (K-LUXURY FLUID STRUCTURE)\n\t•\tPolyglyceryl-3 Methylglucose Distearate — 1.8%\n\t•\tSodium Stearoyl Glutamate — 0.3%\n\t•\tBehenyl + Arachidyl + Stearyl Alcohol — 1%\n\nThis combo gives:\n👉 thin fluid but stable.\n\n⸻\n\n🧴 5️⃣ FILM FORMERS \n\nMost Indian sunscreens miss this.\n\nAdd:\n\t•\tPolysilicone-15 — 2%\n\t•\tTrimethylpentanediol/Adipic Acid/Glycerin Crosspolymer — 1%\n\t•\tVP/Eicosene Copolymer or Acrylates Copolymer — 0.5–1%\n\nResult:\n✔ sweat resistance\n✔ zero pilling under makeup\n✔ longer wear feel\n\n⸻\n\n🌫 6️⃣ TEXTURE & BLUR SYSTEM\n\t•\tSilica — 0.6%\n\t•\tAcrylates/C10-30 Alkyl Acrylate Crosspolymer — 0.25%\n\t•\tCaesalpinia Spinosa Gum — 0.15%\n\t•\tXanthan Gum — 0.1%\n\nGoal: soft focus + elegant dry touch.\n\n⸻\n\n🛡 7️⃣ PRESERVATION SYSTEM (PREMIUM SAFE STACK)\n\t•\tHydroxyacetophenone — 0.4%\n\t•\tCaprylhydroxamic Acid — 0.15%\n\t•\tPhenoxyethanol — 0.7%\n\t•\tGlyceryl Caprylate — 0.3%\n\t•\t1,2-Hexanediol — 0.8%\n\t•\tTrisodium EDDS — 0.1%\n\npH Target: 6.2\n";
  // owner: "Shubhdeep Verma";
  // phone: "+91 98142 87171";
  // poc: null;
  // poc_email: null;
  // priority: "medium";
  // project_code: null;
  // segment: null;
  // status: "new";
  // website: null;
  const [getLeads, { isLoading: leadLoad }] = useGetLeadsMutation();
  const [editLeads, { isLoading: editLoad }] = useEditLeadsMutation();
  const [deleteLeads, { isLoading: deleteLoad }] = useDeleteLeadsMutation();
  const [assignLeads, { isLoading: assignLoad }] = useAssignLeadsMutation();
  const columnHelper = createColumnHelper();
  const [currPage, setCurrPage] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [userData, setUserData] = useState([]);
  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = useState();
  const [assignedUsers, setAssignedUsers] = useState({});

  const [isPop, setIsPop] = useState(false);
  const [isEdit, setIsEdit] = useState(false);


  const handleEdit = (value) => {
    setIsPop(true);
    setIsEdit(true);
    setSelectedRow(value)
  }
  const handleDelete = async(value) => {
    try {
      console.log(value)
      const res = await deleteLeads(value?.id);
      handleDeptData();
      console.log(res)
      // setIsPop(true);
      // setIsEdit(true);
    } catch (error) {
      console.log(error)
    }
    
  }
  const handleAssignTo = async(a,b) => {
    try {
      const res = await assignLeads(`${a}/${b}`);
      handleDeptData();
      // console.log(res)
      // setIsPop(true);
      // setIsEdit(true);
    } catch (error) {
      console.log(error)
    }
    
  }

  const handleDeptData = async () => {
    try {
      const res = await getLeads();
      setTableData(res?.data?.data?.items);
    } catch (error) {
      console.log(error);
    }
  };
  const handleUserData = async () => {
    try {
      const res = await getUsers();
      console.log(res)
      setUserData(res?.data?.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleDeptData();
    handleUserData();
  }, []);
  console.log(assignedUsers)

  const columns = [
    columnHelper.accessor("company_name", {
      header: () => "Company",
      cell: (info) => {
        return (
          <div>
            <span className="text-[#2563eb] cursor-pointer">
              {info.getValue() ? info.getValue() : "-"}
            </span>
          </div>
        );
      },
    }),
    columnHelper.accessor("project_code", {
      header: () => "Project Code",
      cell: (info) => {
        return (
          <div>
            <span className="">{info.getValue() ? info.getValue() : "-"}</span>
          </div>
        );
      },
    }),
    columnHelper.accessor("owner", {
      header: () => "Owner",
      cell: (info) => {
        return (
          <div>
            <span className="">{info.getValue() ? info.getValue() : "-"}</span>
          </div>
        );
      },
    }),
    columnHelper.accessor("email", {
      header: () => "Email",
      cell: (info) => {
        return (
          <div>
            <span className="">{info.getValue() ? info.getValue() : "-"}</span>
          </div>
        );
      },
    }),
    columnHelper.accessor("phone", {
      header: () => "Phone",
      cell: (info) => {
        return (
          <div>
            <span className="">{info.getValue() ? info.getValue() : "-"}</span>
          </div>
        );
      },
    }),
    columnHelper.accessor("status", {
      header: () => "Status",
      cell: (info) => {
        return (
          <div>
            <span className="">{info.getValue() ? info.getValue() : "-"}</span>
          </div>
        );
      },
    }),
    columnHelper.accessor("location", {
      header: () => "Location",
      cell: (info) => {
        return (
          <div>
            <span className="">{info.getValue() ? info.getValue() : "-"}</span>
          </div>
        );
      },
    }),
    columnHelper.accessor("notes", {
      header: () => "Notes",
      cell: (info) => {
        return (
          <div>
            <span className="" title={info.getValue() || ""}>
              {info.getValue()
                ? info.getValue()?.length > 40
                  ? info.getValue().slice(0, 40) + "..."
                  : info.getValue()
                : "-"}
            </span>
          </div>
        );
      },
    }),
    columnHelper.accessor("assigned_to", {
      header: () => "AssignTo",
      cell: (info) => {
        const row = info.row.original; // Access the original row data
        return (
          <div className="flex items-center gap-4">
            <div className="w-[100px]">
              <select
                className="text-[8px] h-8"
                value={assignedUsers[row.id] ?? info.getValue() ?? ""}
                onChange={(e) => {
                  setAssignedUsers((prev) => ({
                    ...prev,
                    [row.id]: e.target.value,
                  }));
                }}
              >
                <option value="">Select User</option>
                {userData && userData?.map((data,index) => (
                  <option key={index} value={data?.id}>
                    {data?.username}
                  </option>))}
              </select>
            </div>

            <div className="flex items-center">
              <div className="flex items-center w-[80px]">
                <button
                  className="h-8 btn"
                  onClick={() => {
                    handleAssignTo(row?.id, assignedUsers[row.id]);
                  }}
                >
                  Assign
                </button>
              </div>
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
                  handleEdit(row);
                }}
              >
                Edit
              </button>
            </div>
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
    company_name: Yup.string().required("Company Name is required"),
    owner: Yup.string().required("Owner is required"),
    email: Yup.string().required("Email is required"),
    phone: Yup.string().required("Phone No is required"),
    status: Yup.string().required("Status is required"),
    location: Yup.string().required("Location is required"),
    segment: Yup.string().required("Segment is required"),
    project_code: Yup.string().required("Project Code is required"),
    notes: Yup.string().required("Notes is required"),
  });

  const initialValues = {
    company_name: "",
    owner: "",
    email: "",
    phone: "",
    status: "",
    location: "",
    segment: "",
    project_code: "",
    notes: "",

    website: "",
    founding_year: "",
    funding_status: "",
    poc: "",
    poc_email: "",
    priority: "",
  };

  const handleSubmit = async (values) => {
    console.log(values);
    if(isEdit){
      try {
        const res = await editLeads(values);
        // const res = await editLeads(values?.id,values);
        setIsPop(false);
        setIsEdit(false);
        handleDeptData();
        // if (res?.data?.statusCode === "101") {
        //   // handleToast("success", "Details Submitted Successfully");
        // } else {
        //   // handleToast("error", res?.data?.statusDescription);
        // }
      } catch (error) {
        console.log(error);
      }
    }
    else{
      try {
        const res = await addLeads(values);
        setIsPop(false);
        setIsEdit(false);
        handleDeptData();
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
    setIsEdit(false)
    // setIsDelete(false);
    // setIsUpdate(false);
    // setIsSubmit(false);
    // setIsView(false);
  };
  

  return (
    <div>
      <NewLeads
        onClose={handleNo}
        visible={isPop}
        clickOutside={false}
        schema={schema}
        handleSubmits={handleSubmit}
        isEdit={isEdit}
        editData={selectedRow}
      />
      <div className="flex justify-between">
        <h2>Sales Leads Database</h2>
        <div className="w-[150px]">
          <button className="btn  h-8" onClick={()=>setIsPop(true)}>+ Add Leads</button>
        </div>
      </div>
      <div>
        {leadLoad ? (
          <div>loading</div>
        ) : (
          <DataTable
            // fetchNextPage={fetchNextPage}
            columns={columns}
            data={tableData}
            currPage={currPage}
            setCurrPage={setCurrPage}
            searchPlaceHolder={"Search by company, owner, project code..."}
          />
        )}
      </div>
    </div>
  );
};

export default SalesDatabase;
