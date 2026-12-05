import { useQuery } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";

function useBookings(){
    const [searchParams] = useSearchParams();
    const filteredValue = searchParams.get("status") || 'all';
    const filter = !filteredValue || filteredValue === 'all' ? null: {field: "status", value: filteredValue};

    const sortByRaw = searchParams.get("sortBy") || "startDate-asc";
    const [field, direction] = sortByRaw.split("-");
    const sortBy = {field, direction}
    const {isPending, data: bookings, error} = useQuery({
        queryKey: ["bookings", filter, sortBy],
        queryFn: ()=> getBookings({filter, sortBy})
    })
    return { isPending, bookings, error};
}
export default useBookings;