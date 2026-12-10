import requireAuth from "../../src/middlewares/auth.js";
import jwt from "jsonwebtoken";
import { expect, test, describe, jest, beforeEach } from '@jest/globals'

describe("Testing Authentication requirement middleware",()=>{
    let req;
    let res;
    let next;
    const secret = "some-random-long-string";

    res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
    }

    next = jest.fn()

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("Auth head is missing",()=>{
        req = {
        headers: {}
    };
        requireAuth(req,res,next)
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({message:"Login required"});
        expect(next).not.toHaveBeenCalled();
    })

    test("Auth token structure is Inavlid",()=>{
        req = {
        headers: {authorization:"tokenGoesHere"}
        };
        requireAuth(req,res,next)
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({message:"Login required"});
        expect(next).not.toHaveBeenCalled();
    })

    test("Auth token is invalid",()=>{
        req = {
            headers: {authorization:"Bearer tokenGoesHere"}
        };
        requireAuth(req,res,next)
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({
            message:"Invalid authentication token.",
            code:"INVALID_TOKEN"
        });
        expect(next).not.toHaveBeenCalled();
    })

    test("Auth token is valid",()=>{
        const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2YjBlNTZiYzVmZjk2MWRkOWQ5M2MyNGEiLCJyb2xlIjoibWVtYmVyIiwiaWF0IjoxNzk2NzIyNjUwLCJleHAiOjE3OTY4MDkwNTB9.O_RCXLDsz4aq11LFdYi7s2AiKKUuz-OCSMREIAzCVdw"
        req = {
            headers: {authorization:`Bearer ${token}`}
        };
        requireAuth(req,res,next)
        expect(next).toHaveBeenCalledTimes(1);
        expect(res.status).not.toHaveBeenCalled();
        expect(res.json).not.toHaveBeenCalled();
    })
})