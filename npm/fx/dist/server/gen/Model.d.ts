import { Model as SharedModel, type ModelLike } from "../../shared/model.js";
export declare class Model extends SharedModel {
    static of(m: ModelLike): Model;
    static is(v: unknown): v is Model;
    toString(): string;
}
