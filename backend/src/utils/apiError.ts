class apiError extends Error {
    statusCode: number;
    data: null;
    success: boolean;
    errors: unknown[];

    constructor(
        statusCode: number,
        message: string = "Something Went Wrong",
        errors: unknown[] = [],
        stack: string = ""
    ) {
        super(message);

        this.statusCode = statusCode;
        this.data = null;
        this.message = message;
        this.success = false;
        this.errors = errors;
        this.name = this.constructor.name;

        if (stack) {
            this.stack = stack;
        } else {
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

export default apiError;
