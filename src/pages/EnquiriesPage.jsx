import React, { useEffect, useState } from "react";
import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
} from "@chakra-ui/react";
import { enquiryService } from "../services/api";
import { TableSkeleton } from "../components/SkeletonLoader";
import Swal from "sweetalert2";
import {
  MdSearch,
  MdFilterList,
  MdDeleteOutline,
  MdPhone,
  MdDateRange,
  MdAccessTime,
  MdPlace,
  MdChevronLeft,
  MdChevronRight,
  MdVisibility,
  MdMoreVert,
  MdRefresh,
} from "react-icons/md";

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [branchFilter, setBranchFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Detail Modal
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  useEffect(() => {
    fetchEnquiries();
  }, [page, branchFilter, statusFilter]);

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const res = await enquiryService.getEnquiries({
        page,
        limit: 8,
        search,
        branch: branchFilter,
        status: statusFilter,
      });
      if (res.success) {
        setEnquiries(res.data);
        setTotalPages(res.totalPages);
        setTotalCount(res.total);
      }
    } catch (err) {
      console.error("Failed to fetch enquiries", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchEnquiries();
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await enquiryService.updateStatus(id, newStatus);
      if (res.success) {
        Swal.fire({
          icon: "success",
          title: "Status Updated",
          text: `Inquiry status changed to ${newStatus}`,
          timer: 1500,
          showConfirmButton: false,
        });
        setEnquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
        );
        if (selectedEnquiry && selectedEnquiry.id === id) {
          setSelectedEnquiry({ ...selectedEnquiry, status: newStatus });
        }
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: err.response?.data?.error || "Could not update status",
      });
    }
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Inquiry?",
      text: `Are you sure you want to delete inquiry ${id}? This action cannot be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e53e3e",
      cancelButtonColor: "#7c7267",
      confirmButtonText: "Yes, Delete",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await enquiryService.deleteEnquiry(id);
          if (res.success) {
            Swal.fire({
              icon: "success",
              title: "Deleted",
              text: "Inquiry removed successfully",
              timer: 1500,
              showConfirmButton: false,
            });
            fetchEnquiries();
          }
        } catch (err) {
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Failed to delete inquiry",
          });
        }
      }
    });
  };

  const viewDetails = (enquiry) => {
    setSelectedEnquiry(enquiry);
    onOpen();
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending":
        return <Badge colorScheme="yellow" px={3} py={1} borderRadius="full">Pending</Badge>;
      case "Confirmed":
        return <Badge colorScheme="green" px={3} py={1} borderRadius="full">Confirmed</Badge>;
      case "Completed":
        return <Badge colorScheme="blue" px={3} py={1} borderRadius="full">Completed</Badge>;
      case "Cancelled":
        return <Badge colorScheme="red" px={3} py={1} borderRadius="full">Cancelled</Badge>;
      default:
        return <Badge px={3} py={1} borderRadius="full">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header & Filter Controls */}
      <div className="bg-white border border-[#e8dfd1] rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold font-serif text-[#221910]">
              Client Inquiries ({totalCount})
            </h2>
            <p className="text-xs text-[#7c7267]">
              Manage website reservation requests, calls, and contact form submissions.
            </p>
          </div>

          <button
            onClick={() => {
              setSearch("");
              setBranchFilter("All");
              setStatusFilter("All");
              setPage(1);
              fetchEnquiries();
            }}
            className="self-start md:self-auto flex items-center gap-1.5 px-3 py-2 bg-[#F7F1E7] hover:bg-[#a67c32] hover:text-white text-xs font-semibold text-[#554d42] rounded-xl border border-[#e8dfd1] transition-colors"
          >
            <MdRefresh size={16} />
            <span>Reset Filters</span>
          </button>
        </div>

        {/* Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {/* Search box */}
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <span className="absolute left-3 text-[#a67c32]">
              <MdSearch size={20} />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search guest, phone, ID..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#FCFBF8] border border-[#e8dfd1] rounded-xl text-xs focus:outline-none focus:border-[#a67c32]"
            />
          </form>

          {/* Branch Filter */}
          <div className="relative">
            <select
              value={branchFilter}
              onChange={(e) => {
                setBranchFilter(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2.5 bg-[#FCFBF8] border border-[#e8dfd1] rounded-xl text-xs font-medium text-[#221910] focus:outline-none focus:border-[#a67c32]"
            >
              <option value="All">All Branches</option>
              <option value="Jouri">Jouri Hotel</option>
              <option value="Retaj">Retaj Salwa Resort</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2.5 bg-[#FCFBF8] border border-[#e8dfd1] rounded-xl text-xs font-medium text-[#221910] focus:outline-none focus:border-[#a67c32]"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* Submit Search Button */}
          <button
            onClick={handleSearchSubmit}
            className="w-full py-2.5 px-4 bg-[#a67c32] hover:bg-[#d4b370] text-white text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5"
          >
            <MdFilterList size={16} />
            <span>Apply Search</span>
          </button>
        </div>
      </div>

      {/* Chakra UI Inquiries Table with Skeletons */}
      {loading ? (
        <TableSkeleton rows={8} />
      ) : (
        <div className="bg-white border border-[#e8dfd1] rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <Table variant="simple" size="sm" className="w-full">
              <Thead bg="#F7F1E7">
                <Tr>
                  <Th color="#a67c32" py={4}>Enquiry ID</Th>
                  <Th color="#a67c32">Guest Name &amp; Phone</Th>
                  <Th color="#a67c32">Branch</Th>
                  <Th color="#a67c32">Treatment / Service</Th>
                  <Th color="#a67c32">Date &amp; Time</Th>
                  <Th color="#a67c32">Status</Th>
                  <Th color="#a67c32" textAlign="center">Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {enquiries.length > 0 ? (
                  enquiries.map((enq) => (
                    <Tr key={enq.id} _hover={{ bg: "#FCFBF8" }} transition="background 0.15s">
                      <Td py={3.5} fontWeight="600" color="#221910">
                        <span className="font-mono text-xs text-[#a67c32]">{enq.id}</span>
                      </Td>
                      <Td>
                        <div className="space-y-0.5">
                          <p className="font-semibold text-xs text-[#221910]">{enq.guestName}</p>
                          <a
                            href={`tel:${enq.guestPhone}`}
                            className="text-[11px] text-[#7c7267] hover:text-[#a67c32] flex items-center gap-1"
                          >
                            <MdPhone size={12} className="text-[#a67c32]" />
                            {enq.guestPhone}
                          </a>
                        </div>
                      </Td>
                      <Td>
                        <span className="inline-block text-xs font-medium text-[#221910] max-w-[150px] truncate">
                          {enq.branch}
                        </span>
                      </Td>
                      <Td>
                        <div className="space-y-0.5">
                          <p className="text-xs font-medium text-[#221910] max-w-[180px] truncate">
                            {enq.treatment || "General Inquiry"}
                          </p>
                          {enq.duration && (
                            <span className="text-[10px] text-[#7c7267] bg-[#F7F1E7] px-2 py-0.5 rounded">
                              {enq.duration}
                            </span>
                          )}
                        </div>
                      </Td>
                      <Td>
                        <div className="text-xs text-[#554d42] space-y-0.5">
                          <span className="flex items-center gap-1">
                            <MdDateRange size={12} className="text-[#a67c32]" />
                            {enq.date || "N/A"}
                          </span>
                          <span className="flex items-center gap-1 text-[11px] text-[#7c7267]">
                            <MdAccessTime size={12} />
                            {enq.time || "N/A"}
                          </span>
                        </div>
                      </Td>
                      <Td>{getStatusBadge(enq.status)}</Td>
                      <Td textAlign="center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => viewDetails(enq)}
                            className="p-1.5 rounded-lg bg-[#F7F1E7] hover:bg-[#a67c32] text-[#554d42] hover:text-white transition-colors"
                            title="View Details"
                          >
                            <MdVisibility size={16} />
                          </button>

                          {/* Quick Status Dropdown */}
                          <Menu>
                            <MenuButton
                              as={Button}
                              size="xs"
                              variant="ghost"
                              p={1}
                              minW="auto"
                              borderRadius="lg"
                            >
                              <MdMoreVert size={16} />
                            </MenuButton>
                            <MenuList zIndex={50} fontSize="xs" minW="140px">
                              <MenuItem onClick={() => handleStatusChange(enq.id, "Pending")}>
                                Mark Pending
                              </MenuItem>
                              <MenuItem onClick={() => handleStatusChange(enq.id, "Confirmed")}>
                                Mark Confirmed
                              </MenuItem>
                              <MenuItem onClick={() => handleStatusChange(enq.id, "Completed")}>
                                Mark Completed
                              </MenuItem>
                              <MenuItem onClick={() => handleStatusChange(enq.id, "Cancelled")}>
                                Mark Cancelled
                              </MenuItem>
                            </MenuList>
                          </Menu>

                          <button
                            onClick={() => handleDelete(enq.id)}
                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-500 hover:text-white transition-colors"
                            title="Delete"
                          >
                            <MdDeleteOutline size={16} />
                          </button>
                        </div>
                      </Td>
                    </Tr>
                  ))
                ) : (
                  <Tr>
                    <Td colSpan={7} textAlign="center" py={8} color="#7c7267">
                      No inquiries match your criteria.
                    </Td>
                  </Tr>
                )}
              </Tbody>
            </Table>
          </div>

          {/* Pagination Bar */}
          <div className="p-4 border-t border-[#e8dfd1] flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#FCFBF8]">
            <span className="text-xs text-[#7c7267]">
              Showing page <strong className="text-[#221910]">{page}</strong> of{" "}
              <strong className="text-[#221910]">{totalPages}</strong> (Total {totalCount} records)
            </span>
            <div className="flex items-center gap-1.5">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-2 rounded-xl border border-[#e8dfd1] bg-white text-[#221910] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F7F1E7] transition-colors"
              >
                <MdChevronLeft size={18} />
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={`w-8 h-8 rounded-xl text-xs font-semibold transition-all ${
                      page === pageNum
                        ? "bg-[#a67c32] text-white shadow-sm"
                        : "bg-white border border-[#e8dfd1] text-[#221910] hover:bg-[#F7F1E7]"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-2 rounded-xl border border-[#e8dfd1] bg-white text-[#221910] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F7F1E7] transition-colors"
              >
                <MdChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Guest Inquiry Full Details Modal */}
      {selectedEnquiry && (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
          <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(4px)" />
          <ModalContent bg="#F7F1E7" borderRadius="3xl" border="1px" borderColor="#e8dfd1" overflow="hidden">
            <ModalHeader bg="#FCFBF8" borderBottom="1px" borderColor="#e8dfd1" py={5}>
              <div className="flex items-center justify-between pr-6">
                <div>
                  <span className="text-[11px] font-bold text-[#a67c32] uppercase tracking-widest">
                    Inquiry Details
                  </span>
                  <h3 className="font-serif font-bold text-lg text-[#221910]">
                    {selectedEnquiry.id} • {selectedEnquiry.guestName}
                  </h3>
                </div>
                {getStatusBadge(selectedEnquiry.status)}
              </div>
            </ModalHeader>
            <ModalCloseButton top={5} right={5} />

            <ModalBody py={6} className="space-y-5 bg-[#FCFBF8]">
              {/* Branch & Source */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 bg-white rounded-xl border border-[#e8dfd1]">
                  <span className="text-[10px] font-bold text-[#7c7267] uppercase block">Location</span>
                  <p className="text-xs font-semibold text-[#221910] mt-1 flex items-center gap-1">
                    <MdPlace className="text-[#a67c32]" />
                    {selectedEnquiry.branch}
                  </p>
                </div>
                <div className="p-3.5 bg-white rounded-xl border border-[#e8dfd1]">
                  <span className="text-[10px] font-bold text-[#7c7267] uppercase block">Source</span>
                  <p className="text-xs font-semibold text-[#221910] mt-1">
                    {selectedEnquiry.source || "Website Form"}
                  </p>
                </div>
              </div>

              {/* Treatment & Time */}
              <div className="p-4 bg-white rounded-xl border border-[#e8dfd1] space-y-2">
                <span className="text-[10px] font-bold text-[#7c7267] uppercase block">Treatment &amp; Slot</span>
                <p className="text-sm font-semibold text-[#a67c32]">
                  {selectedEnquiry.treatment || "General Consultation / Treatment Inquiries"}
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-[#554d42] pt-1 border-t border-[#e8dfd1]/50">
                  <span><strong>Duration:</strong> {selectedEnquiry.duration || "N/A"}</span>
                  <span><strong>Date:</strong> {selectedEnquiry.date || "N/A"}</span>
                  <span><strong>Time:</strong> {selectedEnquiry.time || "N/A"}</span>
                </div>
              </div>

              {/* Guest Contact */}
              <div className="p-4 bg-white rounded-xl border border-[#e8dfd1] space-y-2">
                <span className="text-[10px] font-bold text-[#7c7267] uppercase block">Guest Information</span>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[#7c7267]">Name:</span>
                    <p className="font-semibold text-[#221910]">{selectedEnquiry.guestName}</p>
                  </div>
                  <div>
                    <span className="text-[#7c7267]">Phone:</span>
                    <p className="font-semibold text-[#221910]">{selectedEnquiry.guestPhone}</p>
                  </div>
                  {selectedEnquiry.email && (
                    <div className="col-span-2">
                      <span className="text-[#7c7267]">Email:</span>
                      <p className="font-semibold text-[#221910]">{selectedEnquiry.email}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Guest Notes */}
              <div className="p-4 bg-white rounded-xl border border-[#e8dfd1] space-y-1">
                <span className="text-[10px] font-bold text-[#7c7267] uppercase block">Special Requests / Notes</span>
                <p className="text-xs text-[#554d42] italic">
                  {selectedEnquiry.notes || "No special instructions provided."}
                </p>
              </div>

              {/* Timestamps */}
              <div className="text-[11px] text-[#7c7267] flex justify-between">
                <span>Received: {new Date(selectedEnquiry.createdAt).toLocaleString()}</span>
              </div>
            </ModalBody>

            <ModalFooter bg="#F7F1E7" borderTop="1px" borderColor="#e8dfd1" py={4} gap={2}>
              <div className="flex items-center gap-2 mr-auto">
                <span className="text-xs font-semibold text-[#554d42]">Set Status:</span>
                <select
                  value={selectedEnquiry.status}
                  onChange={(e) => handleStatusChange(selectedEnquiry.id, e.target.value)}
                  className="px-2.5 py-1 bg-white border border-[#e8dfd1] rounded-lg text-xs font-semibold focus:outline-none"
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <a
                href={`https://wa.me/${selectedEnquiry.guestPhone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <span>WhatsApp Guest</span>
              </a>

              <Button onClick={onClose} size="sm" variant="ghost">
                Close
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      )}
    </div>
  );
}
