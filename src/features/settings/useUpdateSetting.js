import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateSettingApi } from "../../services/apiSettings";

function useUpdateSetting() {
    const queryClient = useQueryClient();
    const {isPending: isUpdating, mutate: updateSetting} = useMutation({
        mutationFn: updateSettingApi,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["settings"] });
            toast.success("Setting successfully updated");
        },
        onError: (err) => toast.error(err.message),
    });
    return { isUpdating, updateSetting };
  
}

export default useUpdateSetting
