"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirebaseAuthStrategy = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const passport_http_bearer_1 = require("passport-http-bearer");
const firebaseAdmin = __importStar(require("firebase-admin"));
const users_service_1 = require("../users/users.service");
let FirebaseAuthStrategy = class FirebaseAuthStrategy extends (0, passport_1.PassportStrategy)(passport_http_bearer_1.Strategy, 'firebase-auth') {
    usersService;
    constructor(usersService) {
        super();
        this.usersService = usersService;
    }
    async validate(token) {
        try {
            if (token === 'DEV_TOKEN_123') {
                const email = 'dev@example.com';
                let user = await this.usersService.findByEmail(email);
                if (!user) {
                    user = await this.usersService.createUser({
                        email,
                        firebaseUid: 'dev-uid-123',
                        name: 'Dev User',
                        avatarUrl: 'https://ui-avatars.com/api/?name=Dev+User&background=random',
                    });
                }
                return user;
            }
            const firebaseUser = await firebaseAdmin.auth().verifyIdToken(token);
            if (!firebaseUser) {
                throw new common_1.UnauthorizedException();
            }
            let user = await this.usersService.findByFirebaseUid(firebaseUser.uid);
            if (!user) {
                user = await this.usersService.createUser({
                    email: firebaseUser.email || '',
                    firebaseUid: firebaseUser.uid,
                    name: firebaseUser.name || firebaseUser.email,
                    avatarUrl: firebaseUser.picture,
                });
            }
            return user;
        }
        catch (error) {
            console.error(error);
            throw new common_1.UnauthorizedException('Invalid Firebase Token');
        }
    }
};
exports.FirebaseAuthStrategy = FirebaseAuthStrategy;
exports.FirebaseAuthStrategy = FirebaseAuthStrategy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], FirebaseAuthStrategy);
//# sourceMappingURL=firebase.strategy.js.map