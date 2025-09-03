declare const controller: {
    createNote: (req: import("express").Request, res: import("express").Response) => Promise<import("express").Response<any, Record<string, any>>>;
    getAllNotes: (req: import("express").Request, res: import("express").Response) => Promise<import("express").Response<any, Record<string, any>> | undefined>;
    getNoteById: (req: import("express").Request, res: import("express").Response) => Promise<import("express").Response<any, Record<string, any>>>;
    updateNote: (req: import("express").Request, res: import("express").Response) => Promise<import("express").Response<any, Record<string, any>>>;
    deleteNote: (req: import("express").Request, res: import("express").Response) => Promise<import("express").Response<any, Record<string, any>>>;
};
export default controller;
//# sourceMappingURL=index.d.ts.map