import React, { useEffect, useState } from "react";
import Topbar from "./Topbar";
import { Table } from "../../Components";
import { useDispatch, useSelector } from "react-redux";
import { getClients} from "../../redux/action/user";
import { Tooltip } from "@mui/material";
import { PiTrashLight } from "react-icons/pi";
import Filter from "./Filter";
import User from "./User";
import DeleteClient from "./Delete";
import CreateClient from "./CreateClient";

const Clients = () => {
    const dispatch = useDispatch();
    const { clients, isFetching, error, loggedUser } = useSelector(
        (state) => state.user
    );

    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState("");
    const [openFilters, setOpenFilters] = useState(false);
    const [openUser, setOpenUser] = useState(false);
    const [openCreate, setOpenCreate] = useState(false);

    // Fetch clients when loggedUser is ready
    useEffect(() => {
        if (loggedUser && loggedUser.role) {
            dispatch(getClients()); // temporarily show all clients for testing
        }
    }, [dispatch, loggedUser?._id]);

    const handleOpenDeleteModal = (userId) => {
        setSelectedUserId(userId);
        setOpenDeleteModal(true);
    };

    const handleClientCreated = (newClient) => {
        // Refetch all clients after creating a new one
        dispatch(getClients());
    };

    const columns = [
        {
            field: "uid",
            headerName: "ID",
            width: 70,
            renderCell: (params) => <span>{params.row.uid}</span>,
        },
        {
            field: "Client Name",
            headerName: "Client Name",
            width: 200,
            renderCell: (params) => (
                <div className="text-[#20aee3] hover:text-[#007bff] cursor-pointer">
                    {params.row.firstName} {params.row.lastName}
                </div>
            ),
        },
        {
            field: "username",
            headerName: "Client Username",
            width: 200,
            renderCell: (params) => <div>{params.row.username}</div>,
        },
        {
            field: "phone",
            headerName: "Phone",
            width: 150,
            renderCell: (params) => <div>{params.row.phone}</div>,
        },
        {
            field: "email",
            headerName: "Email",
            width: 220,
            renderCell: (params) => <div>{params.row?.email}</div>,
        },
        {
            field: "action",
            headerName: "Action",
            width: 180,
            renderCell: (params) => (
                <div className="flex gap-[10px]">
                    {loggedUser?.role === "employee" && (
                        <Tooltip placement="top" title="Delete" arrow>
                            <PiTrashLight
                                onClick={() => handleOpenDeleteModal(params.row._id)}
                                className="cursor-pointer text-red-500 text-[23px] hover:text-red-400"
                            />
                        </Tooltip>
                    )}
                </div>
            ),
        },
    ];

    console.log("Clients loaded:", clients); // Debug log

    return (
        <div className="w-full">
            <DeleteClient
                open={openDeleteModal}
                setOpen={setOpenDeleteModal}
                userId={selectedUserId}
            />
            <Filter open={openFilters} setOpen={setOpenFilters} />
            <User open={openUser} setOpen={setOpenUser} />
            <CreateClient
                open={openCreate}
                onClose={() => setOpenCreate(false)}
                onCreated={handleClientCreated}
            />

            <Topbar />
            <div className="flex justify-between items-center mb-4 px-4 p-4">
                <h2 className="text-xl font-bold">Clients</h2>
                {loggedUser?.role === "employee" && (
                    <button
                        onClick={() => setOpenCreate(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                        + Create Client
                    </button>
                )}
            </div>

            <Table
                rows={clients}
                columns={columns}
                isFetching={isFetching}
                error={error}
                rowsPerPage={10}
            />
        </div>
    );
};

export default Clients;
