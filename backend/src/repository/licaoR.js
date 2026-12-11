import { supabase } from "../supabaseClient.js"

export async function LoadTasks(school) {
    try {
        const schoolInfo = String(school).toLowerCase();
        const { data, error } = await supabase
            .from("licoes")
            .select("*")
            .eq("escola", schoolInfo);

        if (error) {
            console.error("We have an error to List tasks: ", error);
            return { sucess: false, error: error };
        };
        return data;

    } catch (error) {
        return { sucess: false, error: error };
    }
}

export async function InsertTask(task) {
    try {
        const taskInfo = task;
        const { data, error } = await supabase
            .from("licoes")
            .insert([{
                name: taskInfo.username,
                titulo_licao: taskInfo.title,
                descricao_licao: taskInfo.description,
                materia: taskInfo.materia,
                data_entrega: taskInfo.data,
                escola: taskInfo.escola
            }])

        if (error) {
            console.error("We have an error to insert: ", error)
            return { sucess: false, error: error };
        }

        return data;
    } catch (error) {
        return { error: error }
    }
}

export async function DeleteTask(Name) {
    try {
        const taskName = String(Name);
        const { data, error } = await supabase
            .from("licoes")
            .delete()
            .eq("titulo_licao", taskName);

        if (error) {
            console.error("We have an error to delete: ", error);
            return { sucess: false, error: error };
        }

        return data;
    }
    catch (error) {
        return { sucess: false, error: error }
    }
}