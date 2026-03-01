import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logOut } from "../features/auth/AuthSlice";
// import { logOut } from "../features/auth/AuthSlice";

// const {data:contents, isFetching} = function(pageNo);
// const [login] = useLoginMutation();


const baseQuery = fetchBaseQuery({
    baseUrl:"https://vcpl-backend-test.onrender.com/api/",
    credentials : "include",
    timeout:40000
})

const baseQueryWithReauth = async (args, api, extraOptions) => {
    try {
        let result = await baseQuery(args, api, extraOptions);
        if (result?.error?.status === 401)
         {            
            const refreshResult = await baseQuery({"method":"POST","url":'auth/refresh/'}, api, extraOptions);
            if (refreshResult?.error?.status !== 401) {
                result = await baseQuery(args, api, extraOptions);
            } 
            else {
                api.dispatch(logOut());
            }
        }
    return result;
    } catch (error) {
        console.log(error)
        api.dispatch(logOut())
    }
  };

  export const apiSlice = createApi({
    baseQuery: baseQueryWithReauth,
    endpoints: (builder) => ({}),
  });