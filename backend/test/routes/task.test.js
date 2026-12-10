import express from "express";
import mongoose from "mongoose"
import taskRouter from "../../src/routes/tasks.js"
import requireAuth from "../../src/middlewares/auth.js";
import {afterAll, beforeAll, describe, expect} from "@jest/globals"
import { MongoMemoryServer } from "mongodb-memory-server"
import jwt from "jsonwebtoken"
import request from "supertest"

let app;
let owner;
let token;

describe("Test task based API calls/paths",()=>{
    beforeAll(async()=>{
        app = new express();
        app.use(express.json());
        app.use("/api/tasks",requireAuth,taskRouter);

        await mongoose.connect("mongodb://localhost:27017/Pulseworksai");

        owner = "6b0d8848a530a2ac7eddd527";
        token = jwt.sign(
            {userId:owner,role:"Member"},
            'some-random-long-string',
            {expiresIn:"1d"}
        );
    });

    test("Need to create a new task withour error",async()=>{
        const response = await request(app).
                        post("/api/tasks/").
                        set({"Authorization" : `Bearer ${token}`}).
                        send({
                            "title" : "Task 1 from the test API",
                            "owner" :  owner
                        })
        expect(response.body.title).toBe("Task 1 from the test API");
        expect(response.body.userId).toBe(owner);
    })

    test("Rejects a task with a title shorter than three characters", async () => {
        const response = await request(app)
            .post("/api/tasks/")
            .set({ Authorization: `Bearer ${token}` })
            .send({ title: "ab", owner });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Task title must be between 3 and 120 characters.");
    });

    test("Rejects a task with an unsupported status", async () => {
        const response = await request(app)
            .post("/api/tasks/")
            .set({ Authorization: `Bearer ${token}` })
            .send({ title: "Task with invalid status", owner, status: "Blocked" });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe("Select a valid task status.");
    });

    
})


