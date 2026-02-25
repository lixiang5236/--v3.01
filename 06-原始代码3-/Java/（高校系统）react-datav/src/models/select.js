// export default {
//     namespace: "select",
//     state: {
//         selectList: [
//             {
//                 event: "covid"
//             }
//         ]
//     },
//     reducers: {
//         updateList(state, action) {
//             let currentSelectList = deepClone(state);
//             currentSelectList.selectList[0] = action.payload;
//             return currentSelectList;
//         }
//         // update(state, { payload: updatedTodo }) {
//         //     return state.map(todo => {
//         //         if (todo.id === updatedTodo.id) {
//         //             return { ...todo, ...updatedTodo };
//         //         } else {
//         //             return todo;
//         //         }
//         //     });
//         // },
//     }
// }

// function deepClone(arr) {
//     let _obj = JSON.stringify(arr),
//         objClone = JSON.parse(_obj);
//     return objClone;
// }



export default {
    namespace: "select",
    state: {
        selectList: [
            {
                event: "covid",
            }
        ]
    },
    reducers: {
        updateList(state, { payload }) {
            return {
                ...state,
                selectList: [payload] // 确保 selectList[0] 始终存在
            };
        }
    }
};
