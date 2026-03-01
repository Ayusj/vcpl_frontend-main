import { useNavigate } from "react-router-dom";
import "./App.css";
import { logOut, selectUserDetail } from "./features/auth/AuthSlice";
import AppRoutes from "./routes/AppRoutes";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useLogOutApiMutation } from "./features/auth/AuthApiSlice";
function App() {
  const userDetails = useSelector(selectUserDetail);
  const [logoutApi, { isLoading: logoutLoad }] = useLogOutApiMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!userDetails) {
      handleLogout();
    }
  }, [userDetails]);

  const handleLogout = async () => {
    try {
      const res = await logoutApi({});
      console.log(res)
      navigate("/login");
      dispatch(logOut());
    } catch (error) {
      console.log(error);
      // navigate("/login");
      navigate("/login");
      dispatch(logOut());
    }
  };

  return (
    <>
      <AppRoutes />
    </>
  );
}

export default App;
