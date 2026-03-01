import { apiSlice } from "../app/ApiSlice";

export const authApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        // master: builder.mutation({
        //     query: credentials => ({
        //         url: 'departments/alldepartments/',
        //         method :'POST',
        //         body: {...credentials}
        //     })
        // }),
        getDepartmentList: builder.mutation({
            query: params => ({
                url: `departments/alldepartments/`,
                method :'GET',
            })
        }),
        getUsersList: builder.mutation({
            query: params => ({
                url: `auth/allusers/`,
                method :'GET',
            })
        }),
        getLeads: builder.mutation({
            query: params => ({
                url: `leads/`,
                method :'GET',
            })
        }),
        addLeads: builder.mutation({
            query: credentials => ({
                url: 'leads/',
                method :'POST',
                body: {...credentials}
            })
        }),
        editLeads: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `leads/${id}/`,
                method: 'PATCH',
                body: data
            })
        }),
        leadStatus: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `leads/${id}/status/`,
                method: 'PATCH',
                body: data
            })
        }),
        leadPriority: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `leads/${id}/priority/`,
                method: 'PATCH',
                body: data
            })
        }),
        deleteLeads: builder.mutation({
            query: params => ({
                url: `leads/${params}/`,
                method :'DELETE',
            })
        }),
        assignLeads: builder.mutation({
            query: params => ({
                url: `/assignleads/${params}`,
                method :'POST',
            })
        }),
    })
})

export const {
    useGetDepartmentListMutation,
    useGetUsersListMutation,
    useGetLeadsMutation,
    useAddLeadsMutation,
    useEditLeadsMutation,
    useDeleteLeadsMutation,
    useAssignLeadsMutation,
    useLeadStatusMutation,
    useLeadPriorityMutation,
} = authApiSlice