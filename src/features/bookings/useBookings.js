import { useQuery } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";

function useBookings(){
    const [searchParams] = useSearchParams();
    const filteredValue = searchParams.get("status") || 'all';
    const filter = !filteredValue || filteredValue === 'all' ? null: {field: "status", value: filteredValue}
    const {isPending, data: bookings, error} = useQuery({
        queryKey: ["bookings", filter],
        queryFn: ()=> getBookings({filter})
    })
    return { isPending, bookings, error};
}
export default useBookings;