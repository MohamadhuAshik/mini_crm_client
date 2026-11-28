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
  IconButton, Tooltip, FormControl, Select, InputLabel, MenuItem
} from "@mui/material";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';






const Leads = () => {
  const navigate = useNavigate()
  const { user } = useAuth()

  const queryClient = useQueryClient();
  const columns = [
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      minWidth: 150,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
      minWidth: 130
    },
    {
      field: "phone",
      headerName: "Phone",
      flex: 1,
      minWidth: 130
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      minWidth: 180
    },
    {
      field: "assignedTo",
      headerName: "Assigned To",
      flex: 1,
      minWidth: 180,
      valueGetter: (value) => value?.name || "Unassigned"
    },
    {
      field: "company",
      headerName: "Company",
      flex: 1,
      minWidth: 180,
      valueGetter: (value) => value?.companyName || "Unassigned"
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
            onClick={() => navigate(`/leads/details/${params.row.id}`)}
          >
            <VisibilityIcon />
          </IconButton>
        </Tooltip>
      ),
    },
    {
      field: "delete",
      headerName: "Delete",
      sortable: false,
      filterable: false,
      width: 80,
      renderCell: (params) => (
        <Tooltip title="Delete Company">
          <IconButton
            color="error"
            onClick={() => handleDeleteLead(params.row._id)}
            disabled={deleteLeadMutation.isPending}
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  const [paginationModel, setPaginationModel] = useState(
    {
      page: 0,
      pageSize: 5
    }
  );
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState("All");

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
      "leads",
      paginationModel.page,
      paginationModel.pageSize,
      debouncedSearch,
      status
    ],

    queryFn: () =>
      apiServices.getAllLeadsData({
        page: paginationModel.page + 1,
        limit: paginationModel.pageSize,
        search: debouncedSearch,
        status
      }),

    placeholderData: (previousData) => previousData
  });

  const rows = data?.data?.map((lead) => ({
    ...lead,
    id: lead._id,
  }))

  if (isError) {
    return (
      <Typography color="error">
        {error?.message || "Failed to fetch companies"}
      </Typography>
    );
  }

  const handleAddLeadClick = () => {
    navigate("/leads/addLead")
  }


  const deleteLeadMutation = useMutation({
    mutationFn: (id) => apiServices.deleteLeadData(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["leads"]
      });
    }
  });

  const handleDeleteLead = (id) => {
    if (window.confirm("Are you sure you want to delete this company?")) {
      deleteLeadMutation.mutate(id);
    }
  };
  return (

    <>
      <div className='flex justify-between items-center p-2'>

        <Typography variant="h5">
          Leads
        </Typography>
        {
          user?.role !== "user" && <button onClick={handleAddLeadClick} className='border p-2 rounded uppercase bg-blue-500 text-white cursor-pointer'>
            Add Leads
          </button>
        }

      </div>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          mb: 2,
          flexWrap: "wrap"
        }}
      >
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
          sx={{ flex: 1, minWidth: 200 }}
        />
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Status</InputLabel>

          <Select
            value={status}
            label="Status"
            onChange={(e) => {
              setStatus(e.target.value);

              setPaginationModel((prev) => ({
                ...prev,
                page: 0
              }));
            }}
          >
            <MenuItem value="All">All Status</MenuItem>
            <MenuItem value="New">New</MenuItem>
            <MenuItem value="Contacted">Contacted</MenuItem>
            <MenuItem value="Qualified">Qualified</MenuItem>
            <MenuItem value="Lost">Lost</MenuItem>
          </Select>
        </FormControl>
      </Box>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={isLoading}
        paginationMode="server"
        rowCount={data?.pagination?.totalLeadData ?? 0}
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
export default Leads
