import { apiSlice } from "../../app/ApiSlice";
import ChangePassword from "../../pages/login/ChangePassword";

export const authApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        loginApi: builder.mutation({
            query: credentials => ({
                url: 'auth/login/',
                method :'POST',
                body: {...credentials}
            })
        }),
        logOutApi: builder.mutation({
            query: credentials => ({
                url: 'auth/logout/',
                method :'POST',
                body: {...credentials}
            })
        }),
        register: builder.mutation({
            query: credentials => ({
                url: 'auth/register/',
                method :'POST',
                body: {...credentials}
            })
        }),
        getPermissions: builder.mutation({
            query: params => ({
                url: `permissions/api/permissions`,
                method :'GET',
            })
        }),
        deleteUsers: builder.mutation({
            query: params => ({
                url: `auth/disableuser/${params}`,
                method :'POST',
            })
        }),
        toggleUser: builder.mutation({
            query: params => ({
                url: `auth/enableuser/${params}`,
                method :'POST',
            })
        }),
        // changePassword: builder.mutation({
        //     query: params => ({
        //         url: `auth/changepassword/${params}`,
        //         method :'PUT',
        //     })
        // }),
        changePassword: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `auth/changepassword/${id}/`,
                method: 'PUT',
                body: data
            })
        }),
    })
})

export const {
    useLoginApiMutation,
    useLogOutApiMutation,
    useRegisterMutation,
    useGetPermissionsMutation,
    useDeleteUsersMutation,
    useToggleUserMutation,
    useChangePasswordMutation,
} = authApiSlice;