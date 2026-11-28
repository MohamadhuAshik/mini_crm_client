import { DataGrid } from '@mui/x-data-grid';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiServices from '../api/api';
import { useState } from 'react';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';

import {

  Box,
  TextField,
  Typography,
  Paper,
   IconButton, Tooltip
} from "@mui/material";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';






const Companies = () => {
  const navigate = useNavigate()
  const {user} = useAuth()
  const queryClient = useQueryClient();
  const columns = [
  {
    field: "companyName",
    headerName: "Company Name",
    flex: 1,
    minWidth: 150,
  },
  {
    field: "industry",
    headerName: "Industry",
    flex: 1,
    minWidth: 130
  },
  {
    field: "location",
    headerName: "Location",
    flex: 1,
    minWidth: 130
  },
  {
    field: "website",
    headerName: "Website",
    flex: 1,
    minWidth: 180
  },
  {
    field: "createdAt",
    headerName: "Created Date",
    flex: 1,
    minWidth: 150,
    valueFormatter: (value) =>
      value ? new Date(value).toLocaleDateString() : ""
  },
  {
    field: "createdAt",
    headerName: "Created Date",
    flex: 1,
    minWidth: 150,
    valueFormatter: (value) =>
      value ? new Date(value).toLocaleDateString() : ""
  },
  {
    field: "view",
    headerName: "View",
    sortable: false,
    filterable: false,
    width: 80,
    renderCell: (params) => (
      <Tooltip title="View Company">
        <IconButton
          color="primary"
          onClick={() => navigate(`/companies/details/${params.row.id}`)}
        >
          <VisibilityIcon />
        </IconButton>
      </Tooltip>
    ),
  },
  // {
  //   field: "delete",
  //   headerName: "Delete",
  //   sortable: false,
  //   filterable: false,
  //   width: 80,
  //   renderCell: (params) => (
  //     <Tooltip title="Delete Company">
  //       <IconButton
  //         color="error"
  //         onClick={() => handleDeleteCompany(params.row._id)}
  //         disabled={deleteCompanyMutation.isPending}
  //       >
  //         <DeleteIcon />
  //       </IconButton>
  //     </Tooltip>
  //   ),
  // },
];

  const [paginationModel, setPaginationModel] = useState(
    {
      page: 0,
      pageSize: 5
    }
  );
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
        setDebouncedSearch(search);
    }, 500);

    return () => {
        clearTimeout(timer);
    };
}, [search]);
  const { data, isLoading, isError, error } = useQuery({
    queryKey: [
      "companies",
      paginationModel.page,
      paginationModel.pageSize,
      debouncedSearch
    ],

    queryFn: () =>
      apiServices.getAllCompaniesData({
        page: paginationModel.page + 1,
        limit: paginationModel.pageSize,
        search:debouncedSearch
      }),

    placeholderData: (previousData) => previousData
  });

  const rows = data?.company?.map((company) => ({
    ...company,
    id: company._id,
  }))

  if (isError) {
    return (
      <Typography color="error">
        {error?.message || "Failed to fetch companies"}
      </Typography>
    );
  }

  const handleAddCompanyClick = ()=>{
    navigate("/companies/addCompany")
  }

  const deleteCompanyMutation = useMutation({
    mutationFn: (id) => apiServices.deleteCompanyData(id),

    onSuccess: () => {
        queryClient.invalidateQueries({
            queryKey: ["companies"]
        });
    }
});

const handleDeleteCompany = (id) => {
    if (window.confirm("Are you sure you want to delete this company?")) {
        deleteCompanyMutation.mutate(id);
    }
};
  return (

    <>
    <div className='flex justify-between items-center p-2'>

      <Typography variant="h5"> 
        Companies
      </Typography>
       {
        user?.role !=="user" &&   <button onClick={handleAddCompanyClick} className='border p-2 rounded uppercase bg-blue-500 text-white cursor-pointer'>
        Add Company
      </button>
      }

    </div>

      <TextField
        fullWidth
        size="small"
        placeholder="Search company, industry or location..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);

          setPaginationModel((prev) => ({
            ...prev,
            page: 0
          }));
        }}
        sx={{ mb: 2 }}
      />

      <DataGrid
        rows={rows}
        columns={columns}
        loading={isLoading}
        paginationMode="server"
        rowCount={data?.pagination?.totalCompanies ?? 0}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        pageSizeOptions={[5, 10]}
        sx={{
          border: 0,
          minHeight: 400
        }}
      />
    </>
  );
}
export default Companies
