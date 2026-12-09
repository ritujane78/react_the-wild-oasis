import styled from "styled-components";
import { useRecentBookings } from "./useRecentBookings";
import Spinner from "../../ui/Spinner";
import { useRecentStays } from "./useRecentStays";
import useCabins from "../cabins/useCabins";
import Stats from "./Stats";
import SalesChart from "./SalesChart";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;
function DashboardLayout() {
  const {isPending: loading1, bookings} = useRecentBookings();
  const {isPending: loading2, stays, confirmedStays, numDays} = useRecentStays();
  const {cabins, isPending: loading3, error} = useCabins();
  


  if(loading1 || loading2 || loading3) return <Spinner />

  return (
    <StyledDashboardLayout>
      <Stats
        bookings={bookings}
        confirmedStays={confirmedStays}
        numDays={numDays}
        cabinCount={cabins?.length}
      />
      <div>Today's activities</div>
      <SalesChart bookings={bookings} numDays={numDays}/>
      <div>Chart Sales</div>
      
    </StyledDashboardLayout>
  )
}

export default DashboardLayout
