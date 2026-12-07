import { useNavigate } from "react-router-dom";
import { useUser } from "../features/authentication/useUser";
import styled from "styled-components";
import Spinner from "./Spinner";
import { useEffect } from "react";

function ProtectedRoute({ children }) {
  const { isAuthenticated, isPending } = useUser();
  const navigate = useNavigate();

  const StyledLoading = styled.div`
    height: 100vh;
    background-color: var(--color-grey-500);
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  useEffect(() => {
    if (!isAuthenticated && !isPending) navigate("/login");
  }, [isAuthenticated, isPending, navigate]);

  if (isPending) {
    <StyledLoading>
      <Spinner />
    </StyledLoading>;
  }
  if (isAuthenticated) return children ;
}

export default ProtectedRoute;
