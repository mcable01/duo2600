/*
ColecoVision emulator core, bundled from https://github.com/mohrt/colecovision
MIT License

Copyright (c) 2026 Monte Ohrt

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
var CV = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // entry-cv.js
  var entry_cv_exports = {};
  __export(entry_cv_exports, {
    CYCLES_PER_LINE: () => CYCLES_PER_LINE,
    ColecoVision: () => ColecoVision,
    Dir: () => Dir,
    FRAME_HEIGHT: () => FRAME_HEIGHT,
    FRAME_WIDTH: () => FRAME_WIDTH,
    LINES_PER_FRAME: () => LINES_PER_FRAME,
    PALETTE: () => PALETTE,
    createCartridge: () => createCartridge,
    detectKind: () => detectKind,
    hasHeader: () => hasHeader,
    keyBit: () => keyBit
  });

  // ../../../tmp/dl2/cv/src/bus.ts
  var BIOS_SIZE = 8192;
  var RAM_SIZE = 1024;
  var OPEN_BUS = 255;
  var ColecoBus = class {
    constructor(vdp, psg, controllers, sgm) {
      this.vdp = vdp;
      this.psg = psg;
      this.controllers = controllers;
      this.sgm = sgm;
    }
    vdp;
    psg;
    controllers;
    sgm;
    ram = new Uint8Array(RAM_SIZE);
    bios = null;
    cartridge = null;
    read(address) {
      if (address < 8192) {
        if (this.sgm.lowerRam) return this.sgm.ram[address];
        return this.bios ? this.bios[address] : OPEN_BUS;
      }
      if (address < 32768) {
        if (this.sgm.upperRam) return this.sgm.ram[address];
        return address >= 24576 ? this.ram[address & RAM_SIZE - 1] : OPEN_BUS;
      }
      return this.cartridge ? this.cartridge.read(address) : OPEN_BUS;
    }
    write(address, value) {
      if (address < 8192) {
        if (this.sgm.lowerRam) this.sgm.ram[address] = value;
      } else if (address < 32768) {
        if (this.sgm.upperRam) this.sgm.ram[address] = value;
        else if (address >= 24576) this.ram[address & RAM_SIZE - 1] = value;
      }
    }
    input(port) {
      port &= 255;
      switch (port & 224) {
        case 160:
          return port & 1 ? this.vdp.readStatus() : this.vdp.readData();
        case 224:
          return this.controllers.read(port & 2 ? 1 : 0);
        case 128:
        case 192:
          return OPEN_BUS;
      }
      return this.sgm.input(port) ?? OPEN_BUS;
    }
    output(port, value) {
      port &= 255;
      switch (port & 224) {
        case 128:
          this.controllers.keypadMode = true;
          return;
        case 160:
          if (port & 1) this.vdp.writeControl(value);
          else this.vdp.writeData(value);
          return;
        case 192:
          this.controllers.keypadMode = false;
          return;
        case 224:
          this.psg.write(value);
          return;
      }
      this.sgm.output(port, value);
    }
  };

  // ../../../tmp/dl2/cv/src/cpu/z80.ts
  var FLAG_C = 1;
  var FLAG_N = 2;
  var FLAG_PV = 4;
  var FLAG_X = 8;
  var FLAG_H = 16;
  var FLAG_Y = 32;
  var FLAG_Z = 64;
  var FLAG_S = 128;
  var FLAGS_XY = FLAG_X | FLAG_Y;
  var FLAGS_SZPV = FLAG_S | FLAG_Z | FLAG_PV;
  var SZ53 = new Uint8Array(256);
  var SZ53P = new Uint8Array(256);
  for (let i = 0; i < 256; i++) {
    SZ53[i] = i & (FLAG_S | FLAGS_XY) | (i === 0 ? FLAG_Z : 0);
    let bits = i;
    bits ^= bits >> 4;
    bits ^= bits >> 2;
    bits ^= bits >> 1;
    SZ53P[i] = SZ53[i] | (bits & 1 ? 0 : FLAG_PV);
  }
  var IM_MODES = [0, 0, 1, 2, 0, 0, 1, 2];
  var Index = { HL: 0, IX: 1, IY: 2 };
  var signed = (byte) => byte & 128 ? byte - 256 : byte;
  var Z80 = class {
    constructor(bus) {
      this.bus = bus;
    }
    bus;
    a = 255;
    f = 255;
    b = 0;
    c = 0;
    d = 0;
    e = 0;
    h = 0;
    l = 0;
    /** The alternate register set (AF', BC', DE', HL'). */
    a2 = 0;
    f2 = 0;
    b2 = 0;
    c2 = 0;
    d2 = 0;
    e2 = 0;
    h2 = 0;
    l2 = 0;
    ix = 65535;
    iy = 65535;
    sp = 65535;
    pc = 0;
    i = 0;
    r = 0;
    iff1 = false;
    iff2 = false;
    im = 0;
    halted = false;
    memptr = 0;
    /** The INT line, held low (true) by a device wanting an interrupt. */
    irq = false;
    /** What a device puts on the data bus when an interrupt is acknowledged (an opcode in IM 0, the vector's low byte in IM 2). */
    irqData = 255;
    /** T-states run since power on. */
    cycles = 0;
    nmiPending = false;
    eiDelay = false;
    index = Index.HL;
    /** T-states of the instruction being executed. */
    t = 0;
    reset() {
      this.pc = 0;
      this.i = this.r = 0;
      this.iff1 = this.iff2 = false;
      this.im = 0;
      this.halted = false;
      this.nmiPending = false;
      this.eiDelay = false;
      this.a = this.f = 255;
      this.sp = 65535;
    }
    /** Signals a non-maskable interrupt (the NMI line going low). */
    nmi() {
      this.nmiPending = true;
    }
    /** Runs one instruction (or accepts an interrupt) and returns the T-states it took. */
    step() {
      this.t = 0;
      if (this.nmiPending) {
        this.nmiPending = false;
        this.acceptNmi();
      } else if (this.irq && this.iff1 && !this.eiDelay) {
        this.acceptInterrupt();
      } else {
        this.eiDelay = false;
        if (this.halted) {
          this.incrementR();
          this.t = 4;
        } else {
          this.executeNext();
        }
      }
      this.cycles += this.t;
      return this.t;
    }
    /** Runs instructions for at least `budget` T-states; returns how many were run. */
    run(budget) {
      let done = 0;
      while (done < budget) done += this.step();
      return done;
    }
    // --- Register pairs -----------------------------------------------------------
    get af() {
      return this.a << 8 | this.f;
    }
    set af(value) {
      this.a = value >> 8 & 255;
      this.f = value & 255;
    }
    get bc() {
      return this.b << 8 | this.c;
    }
    set bc(value) {
      this.b = value >> 8 & 255;
      this.c = value & 255;
    }
    get de() {
      return this.d << 8 | this.e;
    }
    set de(value) {
      this.d = value >> 8 & 255;
      this.e = value & 255;
    }
    get hl() {
      return this.h << 8 | this.l;
    }
    set hl(value) {
      this.h = value >> 8 & 255;
      this.l = value & 255;
    }
    /** HL, IX or IY, depending on the prefix of the current instruction. */
    get xy() {
      return this.index === Index.HL ? this.hl : this.index === Index.IX ? this.ix : this.iy;
    }
    set xy(value) {
      value &= 65535;
      if (this.index === Index.HL) this.hl = value;
      else if (this.index === Index.IX) this.ix = value;
      else this.iy = value;
    }
    /** BC, DE, HL (or IX/IY), SP: the `rp` operand of the instruction encoding. */
    getRp(p) {
      switch (p) {
        case 0:
          return this.bc;
        case 1:
          return this.de;
        case 2:
          return this.xy;
        default:
          return this.sp;
      }
    }
    setRp(p, value) {
      switch (p) {
        case 0:
          this.bc = value;
          break;
        case 1:
          this.de = value;
          break;
        case 2:
          this.xy = value;
          break;
        default:
          this.sp = value & 65535;
      }
    }
    /** Register r (0-7 = B C D E H L - A), with H and L meaning the halves of IX or IY after a prefix. */
    getR(r) {
      if (this.index !== Index.HL && (r === 4 || r === 5)) {
        const pair = this.index === Index.IX ? this.ix : this.iy;
        return r === 4 ? pair >> 8 : pair & 255;
      }
      return this.getRPlain(r);
    }
    setR(r, value) {
      if (this.index !== Index.HL && (r === 4 || r === 5)) {
        const pair = this.index === Index.IX ? this.ix : this.iy;
        const updated = r === 4 ? pair & 255 | value << 8 : pair & 65280 | value;
        if (this.index === Index.IX) this.ix = updated;
        else this.iy = updated;
        return;
      }
      this.setRPlain(r, value);
    }
    /** Register r, ignoring any prefix (as in LD H,(IX+d)). */
    getRPlain(r) {
      switch (r) {
        case 0:
          return this.b;
        case 1:
          return this.c;
        case 2:
          return this.d;
        case 3:
          return this.e;
        case 4:
          return this.h;
        case 5:
          return this.l;
        default:
          return this.a;
      }
    }
    setRPlain(r, value) {
      switch (r) {
        case 0:
          this.b = value;
          break;
        case 1:
          this.c = value;
          break;
        case 2:
          this.d = value;
          break;
        case 3:
          this.e = value;
          break;
        case 4:
          this.h = value;
          break;
        case 5:
          this.l = value;
          break;
        default:
          this.a = value;
      }
    }
    // --- Memory -----------------------------------------------------------------------
    fetch() {
      const value = this.bus.read(this.pc);
      this.pc = this.pc + 1 & 65535;
      return value;
    }
    fetch16() {
      const low = this.fetch();
      return low | this.fetch() << 8;
    }
    /** An M1 cycle: fetches an opcode byte and refreshes R. */
    fetchOpcode() {
      this.incrementR();
      return this.fetch();
    }
    incrementR() {
      this.r = this.r & 128 | this.r + 1 & 127;
    }
    read16(address) {
      return this.bus.read(address) | this.bus.read(address + 1 & 65535) << 8;
    }
    write16(address, value) {
      this.bus.write(address, value & 255);
      this.bus.write(address + 1 & 65535, value >> 8 & 255);
    }
    push(value) {
      this.sp = this.sp - 1 & 65535;
      this.bus.write(this.sp, value >> 8 & 255);
      this.sp = this.sp - 1 & 65535;
      this.bus.write(this.sp, value & 255);
    }
    pop() {
      const value = this.read16(this.sp);
      this.sp = this.sp + 2 & 65535;
      return value;
    }
    /** The address of the (HL) operand: HL, or IX/IY plus a displacement (8 more T-states). */
    operandAddress() {
      if (this.index === Index.HL) return this.hl;
      const address = this.xy + signed(this.fetch()) & 65535;
      this.memptr = address;
      this.t += 8;
      return address;
    }
    /** Register r, or the byte at (HL)/(IX+d) for r = 6. */
    readOperand(r) {
      return r === 6 ? this.bus.read(this.operandAddress()) : this.getR(r);
    }
    // --- Interrupts ---------------------------------------------------------------------
    acceptNmi() {
      this.halted = false;
      this.iff1 = false;
      this.incrementR();
      this.push(this.pc);
      this.pc = this.memptr = 102;
      this.t = 11;
    }
    acceptInterrupt() {
      this.halted = false;
      this.iff1 = this.iff2 = false;
      this.incrementR();
      this.push(this.pc);
      if (this.im === 2) {
        this.pc = this.read16(this.i << 8 | this.irqData);
        this.t = 19;
      } else {
        this.pc = this.im === 0 && (this.irqData & 199) === 199 ? this.irqData & 56 : 56;
        this.t = 13;
      }
      this.memptr = this.pc;
    }
    // --- Decoding -----------------------------------------------------------------------
    executeNext() {
      let op = this.fetchOpcode();
      this.index = Index.HL;
      while (op === 221 || op === 253) {
        this.index = op === 221 ? Index.IX : Index.IY;
        this.t += 4;
        op = this.fetchOpcode();
      }
      if (op === 237) {
        this.index = Index.HL;
        this.executeED(this.fetchOpcode());
      } else if (op === 203) {
        if (this.index === Index.HL) this.executeCB(this.fetchOpcode());
        else this.executeIndexedCB();
      } else {
        this.execute(op);
      }
    }
    condition(cc) {
      switch (cc) {
        case 0:
          return (this.f & FLAG_Z) === 0;
        case 1:
          return (this.f & FLAG_Z) !== 0;
        case 2:
          return (this.f & FLAG_C) === 0;
        case 3:
          return (this.f & FLAG_C) !== 0;
        case 4:
          return (this.f & FLAG_PV) === 0;
        case 5:
          return (this.f & FLAG_PV) !== 0;
        case 6:
          return (this.f & FLAG_S) === 0;
        default:
          return (this.f & FLAG_S) !== 0;
      }
    }
    execute(op) {
      const y = op >> 3 & 7;
      const z = op & 7;
      switch (op >> 6) {
        case 0:
          this.executeQuarter0(op, y, z);
          return;
        case 1:
          if (op === 118) {
            this.halted = true;
            this.t += 4;
          } else if (z === 6) {
            this.setRPlain(y, this.bus.read(this.operandAddress()));
            this.t += 7;
          } else if (y === 6) {
            this.bus.write(this.operandAddress(), this.getRPlain(z));
            this.t += 7;
          } else {
            this.setR(y, this.getR(z));
            this.t += 4;
          }
          return;
        case 2:
          this.alu(y, this.readOperand(z));
          this.t += z === 6 ? 7 : 4;
          return;
        default:
          this.executeQuarter3(y, z);
      }
    }
    executeQuarter0(op, y, z) {
      const p = y >> 1;
      const q = y & 1;
      switch (z) {
        case 0:
          switch (y) {
            case 0:
              this.t += 4;
              return;
            case 1: {
              const { a, f } = this;
              this.a = this.a2;
              this.f = this.f2;
              this.a2 = a;
              this.f2 = f;
              this.t += 4;
              return;
            }
            case 2: {
              const offset = signed(this.fetch());
              this.b = this.b - 1 & 255;
              this.t += 8;
              if (this.b !== 0) this.jumpRelative(offset);
              return;
            }
            case 3:
              this.t += 7;
              this.jumpRelative(signed(this.fetch()));
              return;
            default: {
              const offset = signed(this.fetch());
              this.t += 7;
              if (this.condition(y - 4)) this.jumpRelative(offset);
              return;
            }
          }
        case 1:
          if (q === 0) {
            this.setRp(p, this.fetch16());
            this.t += 10;
          } else {
            this.xy = this.add16(this.xy, this.getRp(p));
            this.t += 11;
          }
          return;
        case 2:
          this.executeIndirectLoad(p, q);
          return;
        case 3:
          this.setRp(p, this.getRp(p) + (q === 0 ? 1 : -1));
          this.t += 6;
          return;
        case 4:
        case 5: {
          const step = z === 4 ? this.inc8 : this.dec8;
          if (y === 6) {
            const address = this.operandAddress();
            this.bus.write(address, step.call(this, this.bus.read(address)));
            this.t += 11;
          } else {
            this.setR(y, step.call(this, this.getR(y)));
            this.t += 4;
          }
          return;
        }
        case 6:
          if (y === 6) {
            const address = this.operandAddress();
            if (this.index !== Index.HL) this.t -= 3;
            this.bus.write(address, this.fetch());
            this.t += 10;
          } else {
            this.setR(y, this.fetch());
            this.t += 7;
          }
          return;
        default:
          this.executeAccumulatorOp(op);
          this.t += 4;
      }
    }
    jumpRelative(offset) {
      this.pc = this.memptr = this.pc + offset & 65535;
      this.t += 5;
    }
    /** LD (BC)/(DE)/(nn),A and HL, and the loads back. */
    executeIndirectLoad(p, q) {
      if (p === 2) {
        const address2 = this.fetch16();
        if (q === 0) this.write16(address2, this.xy);
        else this.xy = this.read16(address2);
        this.memptr = address2 + 1 & 65535;
        this.t += 16;
        return;
      }
      const address = p === 0 ? this.bc : p === 1 ? this.de : this.fetch16();
      if (q === 0) {
        this.bus.write(address, this.a);
        this.memptr = address + 1 & 255 | this.a << 8;
      } else {
        this.a = this.bus.read(address);
        this.memptr = address + 1 & 65535;
      }
      this.t += p === 3 ? 13 : 7;
    }
    /** RLCA, RRCA, RLA, RRA, DAA, CPL, SCF and CCF. */
    executeAccumulatorOp(op) {
      const keep = this.f & FLAGS_SZPV;
      switch (op) {
        case 7: {
          this.a = (this.a << 1 | this.a >> 7) & 255;
          this.f = keep | this.a & (FLAGS_XY | FLAG_C);
          return;
        }
        case 15: {
          const carry = this.a & 1;
          this.a = this.a >> 1 | carry << 7;
          this.f = keep | this.a & FLAGS_XY | carry;
          return;
        }
        case 23: {
          const carry = this.a >> 7;
          this.a = (this.a << 1 | this.f & FLAG_C) & 255;
          this.f = keep | this.a & FLAGS_XY | carry;
          return;
        }
        case 31: {
          const carry = this.a & 1;
          this.a = this.a >> 1 | (this.f & FLAG_C) << 7;
          this.f = keep | this.a & FLAGS_XY | carry;
          return;
        }
        case 39:
          this.daa();
          return;
        case 47:
          this.a ^= 255;
          this.f = this.f & (FLAGS_SZPV | FLAG_C) | FLAG_H | FLAG_N | this.a & FLAGS_XY;
          return;
        case 55:
          this.f = keep | FLAG_C | this.a & FLAGS_XY;
          return;
        default:
          this.f = keep | (this.f & FLAG_C ? FLAG_H : FLAG_C) | this.a & FLAGS_XY;
      }
    }
    executeQuarter3(y, z) {
      const p = y >> 1;
      const q = y & 1;
      switch (z) {
        case 0:
          this.t += 5;
          if (this.condition(y)) {
            this.pc = this.memptr = this.pop();
            this.t += 6;
          }
          return;
        case 1:
          if (q === 0) {
            const value = this.pop();
            if (p === 3) this.af = value;
            else this.setRp(p, value);
            this.t += 10;
            return;
          }
          switch (p) {
            case 0:
              this.pc = this.memptr = this.pop();
              this.t += 10;
              return;
            case 1:
              this.exx();
              this.t += 4;
              return;
            case 2:
              this.pc = this.xy;
              this.t += 4;
              return;
            default:
              this.sp = this.xy;
              this.t += 6;
              return;
          }
        case 2: {
          const address = this.fetch16();
          this.memptr = address;
          if (this.condition(y)) this.pc = address;
          this.t += 10;
          return;
        }
        case 3:
          this.executeMisc(y);
          return;
        case 4: {
          const address = this.fetch16();
          this.memptr = address;
          this.t += 10;
          if (this.condition(y)) {
            this.push(this.pc);
            this.pc = address;
            this.t += 7;
          }
          return;
        }
        case 5:
          if (q === 0) {
            this.push(p === 3 ? this.af : this.getRp(p));
            this.t += 11;
          } else {
            const address = this.fetch16();
            this.push(this.pc);
            this.pc = this.memptr = address;
            this.t += 17;
          }
          return;
        case 6:
          this.alu(y, this.fetch());
          this.t += 7;
          return;
        default:
          this.push(this.pc);
          this.pc = this.memptr = y << 3;
          this.t += 11;
      }
    }
    executeMisc(y) {
      switch (y) {
        case 0:
          this.pc = this.memptr = this.fetch16();
          this.t += 10;
          return;
        case 2: {
          const port = this.fetch();
          this.bus.output(this.a << 8 | port, this.a);
          this.memptr = port + 1 & 255 | this.a << 8;
          this.t += 11;
          return;
        }
        case 3: {
          const port = this.a << 8 | this.fetch();
          this.a = this.bus.input(port);
          this.memptr = port + 1 & 65535;
          this.t += 11;
          return;
        }
        case 4: {
          const value = this.read16(this.sp);
          this.write16(this.sp, this.xy);
          this.xy = this.memptr = value;
          this.t += 19;
          return;
        }
        case 5: {
          const { d, e } = this;
          this.d = this.h;
          this.e = this.l;
          this.h = d;
          this.l = e;
          this.t += 4;
          return;
        }
        case 6:
          this.iff1 = this.iff2 = false;
          this.t += 4;
          return;
        default:
          this.iff1 = this.iff2 = true;
          this.eiDelay = true;
          this.t += 4;
      }
    }
    exx() {
      let swap = this.b;
      this.b = this.b2;
      this.b2 = swap;
      swap = this.c;
      this.c = this.c2;
      this.c2 = swap;
      swap = this.d;
      this.d = this.d2;
      this.d2 = swap;
      swap = this.e;
      this.e = this.e2;
      this.e2 = swap;
      swap = this.h;
      this.h = this.h2;
      this.h2 = swap;
      swap = this.l;
      this.l = this.l2;
      this.l2 = swap;
    }
    // --- CB prefix ----------------------------------------------------------------------
    executeCB(op) {
      const x = op >> 6;
      const y = op >> 3 & 7;
      const z = op & 7;
      const value = z === 6 ? this.bus.read(this.hl) : this.getRPlain(z);
      if (x === 1) {
        this.bit(y, value, z === 6 ? this.memptr >> 8 : value);
        this.t += z === 6 ? 12 : 8;
        return;
      }
      const result = this.bitOp(x, y, value);
      if (z === 6) this.bus.write(this.hl, result);
      else this.setRPlain(z, result);
      this.t += z === 6 ? 15 : 8;
    }
    /** DD CB d op / FD CB d op: the operation on (IX+d), also copied to a register unless op names (HL). */
    executeIndexedCB() {
      const address = this.xy + signed(this.fetch()) & 65535;
      const op = this.fetch();
      this.memptr = address;
      const x = op >> 6;
      const y = op >> 3 & 7;
      const z = op & 7;
      const value = this.bus.read(address);
      if (x === 1) {
        this.bit(y, value, address >> 8);
        this.t += 16;
        return;
      }
      const result = this.bitOp(x, y, value);
      this.bus.write(address, result);
      if (z !== 6) this.setRPlain(z, result);
      this.t += 19;
    }
    /** A rotate or shift (x = 0), RES (x = 2) or SET (x = 3). */
    bitOp(x, y, value) {
      if (x === 2) return value & ~(1 << y);
      if (x === 3) return value | 1 << y;
      let result;
      let carry;
      switch (y) {
        case 0:
          carry = value >> 7;
          result = (value << 1 | carry) & 255;
          break;
        case 1:
          carry = value & 1;
          result = value >> 1 | carry << 7;
          break;
        case 2:
          carry = value >> 7;
          result = (value << 1 | this.f & FLAG_C) & 255;
          break;
        case 3:
          carry = value & 1;
          result = value >> 1 | (this.f & FLAG_C) << 7;
          break;
        case 4:
          carry = value >> 7;
          result = value << 1 & 255;
          break;
        case 5:
          carry = value & 1;
          result = value >> 1 | value & 128;
          break;
        case 6:
          carry = value >> 7;
          result = (value << 1 | 1) & 255;
          break;
        default:
          carry = value & 1;
          result = value >> 1;
      }
      this.f = SZ53P[result] | carry;
      return result;
    }
    /** BIT n: bits 5 and 3 come from `xySource` (the value, or MEMPTR's high byte for memory operands). */
    bit(n, value, xySource) {
      const set = value & 1 << n;
      this.f = this.f & FLAG_C | FLAG_H | xySource & FLAGS_XY | (set ? n === 7 ? FLAG_S : 0 : FLAG_Z | FLAG_PV);
    }
    // --- ED prefix ----------------------------------------------------------------------
    executeED(op) {
      const x = op >> 6;
      const y = op >> 3 & 7;
      const z = op & 7;
      if (x === 2 && y >= 4 && z <= 3) {
        this.blockOp(y, z);
        return;
      }
      if (x !== 1) {
        this.t += 8;
        return;
      }
      const p = y >> 1;
      const q = y & 1;
      switch (z) {
        case 0: {
          const value = this.bus.input(this.bc);
          this.memptr = this.bc + 1 & 65535;
          if (y !== 6) this.setRPlain(y, value);
          this.f = this.f & FLAG_C | SZ53P[value];
          this.t += 12;
          return;
        }
        case 1:
          this.bus.output(this.bc, y === 6 ? 0 : this.getRPlain(y));
          this.memptr = this.bc + 1 & 65535;
          this.t += 12;
          return;
        case 2:
          this.memptr = this.hl + 1 & 65535;
          this.hl = q === 0 ? this.sbc16(this.hl, this.getRp(p)) : this.adc16(this.hl, this.getRp(p));
          this.t += 15;
          return;
        case 3: {
          const address = this.fetch16();
          if (q === 0) this.write16(address, this.getRp(p));
          else this.setRp(p, this.read16(address));
          this.memptr = address + 1 & 65535;
          this.t += 20;
          return;
        }
        case 4: {
          const value = this.a;
          this.a = 0;
          this.alu(2, value);
          this.t += 8;
          return;
        }
        case 5:
          this.pc = this.memptr = this.pop();
          this.iff1 = this.iff2;
          this.t += 14;
          return;
        case 6:
          this.im = IM_MODES[y];
          this.t += 8;
          return;
        default:
          this.executeEDMisc(y);
      }
    }
    executeEDMisc(y) {
      switch (y) {
        case 0:
          this.i = this.a;
          this.t += 9;
          return;
        case 1:
          this.r = this.a;
          this.t += 9;
          return;
        case 2:
        // LD A,I
        case 3:
          this.a = y === 2 ? this.i : this.r;
          this.f = this.f & FLAG_C | SZ53[this.a] | (this.iff2 ? FLAG_PV : 0);
          this.t += 9;
          return;
        case 4: {
          const value = this.bus.read(this.hl);
          this.bus.write(this.hl, (this.a << 4 | value >> 4) & 255);
          this.a = this.a & 240 | value & 15;
          this.f = this.f & FLAG_C | SZ53P[this.a];
          this.memptr = this.hl + 1 & 65535;
          this.t += 18;
          return;
        }
        case 5: {
          const value = this.bus.read(this.hl);
          this.bus.write(this.hl, (value << 4 | this.a & 15) & 255);
          this.a = this.a & 240 | value >> 4;
          this.f = this.f & FLAG_C | SZ53P[this.a];
          this.memptr = this.hl + 1 & 65535;
          this.t += 18;
          return;
        }
        default:
          this.t += 8;
      }
    }
    /** LDI/LDD/CPI/CPD/INI/IND/OUTI/OUTD (y = 4, 5) and their repeating forms (y = 6, 7). */
    blockOp(y, z) {
      const step = y & 1 ? -1 : 1;
      const repeats = y >= 6;
      let again = false;
      switch (z) {
        case 0: {
          const value = this.bus.read(this.hl);
          this.bus.write(this.de, value);
          this.hl = this.hl + step;
          this.de = this.de + step;
          this.bc = this.bc - 1;
          const n = value + this.a & 255;
          this.f = this.f & (FLAG_S | FLAG_Z | FLAG_C) | (this.bc !== 0 ? FLAG_PV : 0) | n & FLAG_X | (n & 2) << 4;
          again = this.bc !== 0;
          break;
        }
        case 1: {
          const value = this.bus.read(this.hl);
          const result = this.a - value & 255;
          const halfCarry = (this.a ^ value ^ result) & FLAG_H;
          const n = result - (halfCarry ? 1 : 0);
          this.hl = this.hl + step;
          this.bc = this.bc - 1;
          this.memptr = this.memptr + step & 65535;
          this.f = this.f & FLAG_C | FLAG_N | SZ53[result] & ~FLAGS_XY | halfCarry | (this.bc !== 0 ? FLAG_PV : 0) | n & FLAG_X | (n & 2) << 4;
          again = this.bc !== 0 && result !== 0;
          break;
        }
        case 2: {
          const value = this.bus.input(this.bc);
          this.memptr = this.bc + step & 65535;
          this.bus.write(this.hl, value);
          this.b = this.b - 1 & 255;
          this.hl = this.hl + step;
          this.blockIoFlags(value, value + (this.c + step & 255));
          again = this.b !== 0;
          break;
        }
        default: {
          const value = this.bus.read(this.hl);
          this.b = this.b - 1 & 255;
          this.bus.output(this.bc, value);
          this.memptr = this.bc + step & 65535;
          this.hl = this.hl + step;
          this.blockIoFlags(value, value + this.l);
          again = this.b !== 0;
        }
      }
      if (repeats && again) {
        this.pc = this.pc - 2 & 65535;
        this.memptr = this.pc + 1 & 65535;
        this.t += 21;
      } else {
        this.t += 16;
      }
    }
    blockIoFlags(value, k) {
      this.f = SZ53[this.b] | (value & 128) >> 6 | (k > 255 ? FLAG_H | FLAG_C : 0) | SZ53P[k & 7 ^ this.b] & FLAG_PV;
    }
    // --- Arithmetic ---------------------------------------------------------------------
    /** ADD, ADC, SUB, SBC, AND, XOR, OR or CP (y = 0-7) with A. */
    alu(y, value) {
      const a = this.a;
      switch (y) {
        case 0:
        case 1: {
          const result = a + value + (y === 1 ? this.f & FLAG_C : 0);
          this.a = result & 255;
          this.f = SZ53[this.a] | result >> 8 & FLAG_C | (a ^ value ^ result) & FLAG_H | ((a ^ result) & (value ^ result) & 128) >> 5;
          return;
        }
        case 2:
        case 3:
        case 7: {
          const result = a - value - (y === 3 ? this.f & FLAG_C : 0);
          const flags = FLAG_N | result >> 8 & FLAG_C | (a ^ value ^ result) & FLAG_H | ((a ^ value) & (a ^ result) & 128) >> 5;
          if (y === 7) {
            this.f = flags | SZ53[result & 255] & ~FLAGS_XY | value & FLAGS_XY;
          } else {
            this.a = result & 255;
            this.f = flags | SZ53[this.a];
          }
          return;
        }
        case 4:
          this.a = a & value;
          this.f = SZ53P[this.a] | FLAG_H;
          return;
        case 5:
          this.a = a ^ value;
          this.f = SZ53P[this.a];
          return;
        default:
          this.a = a | value;
          this.f = SZ53P[this.a];
      }
    }
    inc8(value) {
      const result = value + 1 & 255;
      this.f = this.f & FLAG_C | SZ53[result] | (value === 127 ? FLAG_PV : 0) | ((value & 15) === 15 ? FLAG_H : 0);
      return result;
    }
    dec8(value) {
      const result = value - 1 & 255;
      this.f = this.f & FLAG_C | FLAG_N | SZ53[result] | (value === 128 ? FLAG_PV : 0) | ((value & 15) === 0 ? FLAG_H : 0);
      return result;
    }
    add16(a, b) {
      const result = a + b;
      this.memptr = a + 1 & 65535;
      this.f = this.f & FLAGS_SZPV | result >> 16 & FLAG_C | result >> 8 & FLAGS_XY | (a ^ b ^ result) >> 8 & FLAG_H;
      return result & 65535;
    }
    adc16(a, b) {
      const result = a + b + (this.f & FLAG_C);
      this.f = result >> 16 & FLAG_C | result >> 8 & (FLAG_S | FLAGS_XY) | (a ^ b ^ result) >> 8 & FLAG_H | ((a ^ result) & (b ^ result) & 32768) >> 13 | ((result & 65535) === 0 ? FLAG_Z : 0);
      return result & 65535;
    }
    sbc16(a, b) {
      const result = a - b - (this.f & FLAG_C);
      this.f = FLAG_N | result >> 16 & FLAG_C | result >> 8 & (FLAG_S | FLAGS_XY) | (a ^ b ^ result) >> 8 & FLAG_H | ((a ^ b) & (a ^ result) & 32768) >> 13 | ((result & 65535) === 0 ? FLAG_Z : 0);
      return result & 65535;
    }
    daa() {
      const a = this.a;
      let correction = 0;
      let carry = this.f & FLAG_C;
      if (this.f & FLAG_H || (a & 15) > 9) correction = 6;
      if (carry || a > 153) {
        correction |= 96;
        carry = FLAG_C;
      }
      let halfCarry;
      if (this.f & FLAG_N) {
        halfCarry = (this.f & FLAG_H) !== 0 && (a & 15) < 6;
        this.a = a - correction & 255;
      } else {
        halfCarry = (a & 15) > 9;
        this.a = a + correction & 255;
      }
      this.f = SZ53P[this.a] | this.f & FLAG_N | carry | (halfCarry ? FLAG_H : 0);
    }
  };

  // ../../../tmp/dl2/cv/src/io/controllers.ts
  var Dir = { Up: 1, Right: 2, Down: 4, Left: 8 };
  var KEYPAD_KEYS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "#"];
  var keyBit = (key) => 1 << KEYPAD_KEYS.indexOf(key);
  var KEYPAD_CODES = [10, 13, 7, 12, 2, 3, 14, 5, 1, 11, 9, 6, 8, 4]; // last two: Super Action purple and blue buttons
  var NO_KEY = 15;
  var FIRE = 64;
  var IDLE_LINES = 48;
  var idle = () => ({ dirs: 0, leftFire: false, rightFire: false, keys: 0 });
  var ControllerInput = class {
    sources = /* @__PURE__ */ new Map();
    set(source, state) {
      this.sources.set(source, { ...idle(), ...state });
    }
    clear(source) {
      this.sources.delete(source);
    }
    get state() {
      const merged = idle();
      for (const state of this.sources.values()) {
        merged.dirs |= state.dirs;
        merged.leftFire ||= state.leftFire;
        merged.rightFire ||= state.rightFire;
        merged.keys |= state.keys;
      }
      return merged;
    }
  };
  var Controllers = class {
    keypadMode = false;
    inputs = [new ControllerInput(), new ControllerInput()];
    reset() {
      this.keypadMode = false;
    }
    read(port) {
      const state = this.inputs[port].state;
      if (this.keypadMode) {
        let code = NO_KEY;
        KEYPAD_CODES.forEach((keyCode, key) => {
          if (state.keys & 1 << key) code &= keyCode;
        });
        return IDLE_LINES | code | (state.rightFire ? 0 : FIRE);
      }
      return IDLE_LINES | ~state.dirs & 15 | (state.leftFire ? 0 : FIRE);
    }
  };

  // ../../../tmp/dl2/cv/src/sound/ay8910.ts
  var AY_VOLUMES = [
    0,
    0.0106,
    0.015,
    0.0222,
    0.0361,
    0.0533,
    0.0789,
    0.1124,
    0.1529,
    0.2268,
    0.3376,
    0.4777,
    0.5932,
    0.7406,
    0.8681,
    1
  ];
  var REGISTER_MASKS = [255, 15, 255, 15, 255, 15, 31, 255, 31, 31, 31, 255, 255, 15, 255, 255];
  var ENVELOPE_SHAPE = 13;
  var Ay8910 = class {
    registers = new Uint8Array(16);
    selected = 0;
    toneCounters = new Uint16Array(3);
    toneOutputs = new Uint8Array(3);
    noiseCounter = 0;
    /** 17-bit shift register; bit 0 is the noise output. */
    noiseShifter = 1;
    envelopeCounter = 0;
    envelopeStep = 15;
    envelopeAttack = 0;
    envelopeHold = false;
    envelopeAlternate = false;
    envelopeHolding = false;
    envelopeVolume = 0;
    /** Noise and envelope run at half the tone rate. */
    prescale = 0;
    reset() {
      this.registers.fill(0);
      this.selected = 0;
      this.toneCounters.fill(0);
      this.toneOutputs.fill(0);
      this.noiseCounter = 0;
      this.noiseShifter = 1;
      this.envelopeCounter = 0;
      this.prescale = 0;
      this.startEnvelope(0);
    }
    select(register) {
      this.selected = register & 15;
    }
    read() {
      return this.registers[this.selected];
    }
    write(value) {
      const register = this.selected;
      this.registers[register] = value & REGISTER_MASKS[register];
      if (register === ENVELOPE_SHAPE) this.startEnvelope(value & 15);
    }
    startEnvelope(shape) {
      this.envelopeAttack = shape & 4 ? 15 : 0;
      if ((shape & 8) === 0) {
        this.envelopeHold = true;
        this.envelopeAlternate = this.envelopeAttack !== 0;
      } else {
        this.envelopeHold = (shape & 1) !== 0;
        this.envelopeAlternate = (shape & 2) !== 0;
      }
      this.envelopeStep = 15;
      this.envelopeHolding = false;
      this.envelopeCounter = 0;
      this.envelopeVolume = this.envelopeStep ^ this.envelopeAttack;
    }
    period(channel) {
      return this.registers[channel * 2] | this.registers[channel * 2 + 1] << 8 || 1;
    }
    /** Advances 8 input clocks and returns the mixed level, 0 to 3. */
    tick() {
      const { toneCounters, toneOutputs, registers } = this;
      for (let channel = 0; channel < 3; channel++) {
        if (++toneCounters[channel] >= this.period(channel)) {
          toneCounters[channel] = 0;
          toneOutputs[channel] ^= 1;
        }
      }
      this.prescale ^= 1;
      if (this.prescale) {
        if (++this.noiseCounter >= (registers[6] || 1)) {
          this.noiseCounter = 0;
          const s = this.noiseShifter;
          this.noiseShifter = s >> 1 | ((s ^ s >> 3) & 1) << 16;
        }
        if (++this.envelopeCounter >= (registers[11] | registers[12] << 8 || 1)) {
          this.envelopeCounter = 0;
          this.stepEnvelope();
        }
      }
      const mixer = registers[7];
      const noise = this.noiseShifter & 1;
      let level = 0;
      for (let channel = 0; channel < 3; channel++) {
        const tone = toneOutputs[channel] | mixer >> channel & 1;
        const noiseOn = noise | mixer >> channel + 3 & 1;
        if (!(tone & noiseOn)) continue;
        const amplitude = registers[8 + channel];
        level += AY_VOLUMES[amplitude & 16 ? this.envelopeVolume : amplitude & 15];
      }
      return level;
    }
    stepEnvelope() {
      if (this.envelopeHolding) return;
      this.envelopeStep--;
      if (this.envelopeStep < 0) {
        if (this.envelopeHold) {
          if (this.envelopeAlternate) this.envelopeAttack ^= 15;
          this.envelopeHolding = true;
          this.envelopeStep = 0;
        } else {
          if (this.envelopeAlternate) this.envelopeAttack ^= 15;
          this.envelopeStep = 15;
        }
      }
      this.envelopeVolume = this.envelopeStep ^ this.envelopeAttack;
    }
  };

  // ../../../tmp/dl2/cv/src/sgm.ts
  var SGM_PORTS = {
    ayAddress: 80,
    ayWrite: 81,
    ayRead: 82,
    /** Bit 0 set: RAM at 2000-7FFF (replacing the console's 1K). */
    upperRam: 83,
    /** Bit 1 clear: RAM at 0000-1FFF instead of the BIOS. */
    lowerRam: 127
  };
  var SuperGameModule = class {
    /** Whether the module is plugged in. */
    enabled = true;
    /** Indexed by CPU address: 0000-1FFF is the lower 8K, 2000-7FFF the upper 24K. */
    ram = new Uint8Array(32768);
    ay = new Ay8910();
    upperPaged = false;
    lowerPaged = false;
    get upperRam() {
      return this.enabled && this.upperPaged;
    }
    get lowerRam() {
      return this.enabled && this.lowerPaged;
    }
    reset() {
      this.upperPaged = this.lowerPaged = false;
      this.ram.fill(0);
      this.ay.reset();
    }
    /** Handles a write to one of its ports; returns false for other ports. */
    output(port, value) {
      if (!this.enabled) return false;
      switch (port) {
        case SGM_PORTS.ayAddress:
          this.ay.select(value);
          return true;
        case SGM_PORTS.ayWrite:
          this.ay.write(value);
          return true;
        case SGM_PORTS.upperRam:
          this.upperPaged = (value & 1) !== 0;
          return true;
        case SGM_PORTS.lowerRam:
          this.lowerPaged = (value & 2) === 0;
          return true;
        default:
          return false;
      }
    }
    /** Reads one of its ports, or null for other ports. */
    input(port) {
      return this.enabled && port === SGM_PORTS.ayRead ? this.ay.read() : null;
    }
  };

  // ../../../tmp/dl2/cv/src/sound/mixer.ts
  var CPU_CYCLES_PER_TICK = 16;
  var SN_GAIN = 0.5 / 4;
  var AY_GAIN = 0.5 / 3;
  var DC_BLOCK = 0.995;
  var AudioMixer = class {
    constructor(psg, ay, ayPresent) {
      this.psg = psg;
      this.ay = ay;
      this.ayPresent = ayPresent;
    }
    psg;
    ay;
    ayPresent;
    cyclePhase = 0;
    ticksPerSample = 1;
    position = 0;
    sum = 0;
    count = 0;
    lastIn = 0;
    lastOut = 0;
    buffer = new Float32Array(4096);
    length = 0;
    setRates(cpuHz, sampleRate) {
      this.ticksPerSample = cpuHz / CPU_CYCLES_PER_TICK / sampleRate;
    }
    /** Advances the chips by `cycles` CPU cycles. */
    run(cycles) {
      this.cyclePhase += cycles;
      const withAy = this.ayPresent();
      while (this.cyclePhase >= CPU_CYCLES_PER_TICK) {
        this.cyclePhase -= CPU_CYCLES_PER_TICK;
        let level = this.psg.tick() * SN_GAIN;
        if (withAy) level += this.ay.tick() * AY_GAIN;
        this.sum += level;
        this.count++;
        this.position++;
        if (this.position >= this.ticksPerSample) {
          this.position -= this.ticksPerSample;
          this.emit(this.sum / this.count);
          this.sum = this.count = 0;
        }
      }
    }
    emit(value) {
      const out = value - this.lastIn + DC_BLOCK * this.lastOut;
      this.lastIn = value;
      this.lastOut = out;
      if (this.length === this.buffer.length) {
        const bigger = new Float32Array(this.buffer.length * 2);
        bigger.set(this.buffer);
        this.buffer = bigger;
      }
      this.buffer[this.length++] = out;
    }
    /** The samples made since the last call. */
    takeSamples() {
      const samples = this.buffer.slice(0, this.length);
      this.length = 0;
      return samples;
    }
  };

  // ../../../tmp/dl2/cv/src/sound/sn76489.ts
  var SN_VOLUMES = Array.from({ length: 16 }, (_, i) => i === 15 ? 0 : 10 ** (-i / 10));
  var NOISE_SEED = 16384;
  var Sn76489 = class {
    /** 10-bit tone periods for channels 0-2. */
    tones = new Uint16Array(3);
    /** Attenuation of channels 0-3 (15 = silent). */
    volumes = new Uint8Array([15, 15, 15, 15]);
    counters = new Uint16Array(4);
    /** Square-wave output of each channel (the noise channel's is the shift register's bit 0). */
    outputs = new Uint8Array(4);
    /** Noise control: bit 2 = white noise, bits 1-0 = rate (3 = follow tone channel 2). */
    noise = 0;
    shifter = NOISE_SEED;
    /** The register selected by the last latch byte: channel * 2 + (1 for attenuation). */
    latch = 0;
    /** The noise channel's own square wave, which clocks the shift register. */
    noiseToggle = 0;
    reset() {
      this.tones.fill(0);
      this.volumes.fill(15);
      this.counters.fill(0);
      this.outputs.fill(0);
      this.noise = 0;
      this.shifter = NOISE_SEED;
      this.latch = 0;
      this.noiseToggle = 0;
    }
    write(value) {
      if (value & 128) {
        this.latch = value >> 4 & 7;
        this.writeLatched(value & 15, true);
      } else {
        this.writeLatched(value, false);
      }
    }
    writeLatched(data, low) {
      const channel = this.latch >> 1;
      if (this.latch & 1) {
        this.volumes[channel] = data & 15;
      } else if (channel === 3) {
        this.noise = data & 7;
        this.shifter = NOISE_SEED;
      } else if (low) {
        this.tones[channel] = this.tones[channel] & 1008 | data & 15;
      } else {
        this.tones[channel] = this.tones[channel] & 15 | (data & 63) << 4;
      }
    }
    /** Advances one internal clock (input / 16) and returns the mixed level, 0 to 4. */
    tick() {
      const { counters, outputs, tones } = this;
      for (let channel = 0; channel < 3; channel++) {
        if (counters[channel] > 0) counters[channel]--;
        if (counters[channel] === 0) {
          counters[channel] = tones[channel] || 1024;
          outputs[channel] ^= 1;
        }
      }
      if (counters[3] > 0) counters[3]--;
      if (counters[3] === 0) {
        const rate = this.noise & 3;
        counters[3] = rate === 3 ? tones[2] || 1024 : 16 << rate;
        this.noiseToggle ^= 1;
        if (this.noiseToggle) this.shiftNoise();
      }
      outputs[3] = this.shifter & 1;
      const { volumes } = this;
      return (outputs[0] ? SN_VOLUMES[volumes[0]] : 0) + (outputs[1] ? SN_VOLUMES[volumes[1]] : 0) + (outputs[2] ? SN_VOLUMES[volumes[2]] : 0) + (outputs[3] ? SN_VOLUMES[volumes[3]] : 0);
    }
    shiftNoise() {
      const s = this.shifter;
      const feedback = this.noise & 4 ? (s ^ s >> 1) & 1 : s & 1;
      this.shifter = s >> 1 | feedback << 14;
    }
  };

  // ../../../tmp/dl2/cv/src/state/snapshot.ts
  var SKIPPED_FIELDS = /* @__PURE__ */ new Set(["rom", "bios", "framebuffer", "buffer", "inputs", "spriteLine"]);
  var isTyped = (value) => ArrayBuffer.isView(value) && !(value instanceof DataView);
  function captureValue(value, seen) {
    if (value === null || value === void 0) return value;
    switch (typeof value) {
      case "number":
      case "string":
      case "boolean":
        return value;
      case "function":
        return SKIP;
    }
    if (isTyped(value)) return { bytes: value.slice() };
    if (Array.isArray(value)) return { array: value.map((item) => orNull(captureValue(item, seen))) };
    if (value instanceof Map) {
      if ([...value.values()].some((item) => typeof item === "function")) return SKIP;
      return { map: [...value.entries()].map(([key, item]) => [key, orNull(captureValue(item, seen))]) };
    }
    if (value instanceof Set) return { set: [...value].map((item) => orNull(captureValue(item, seen))) };
    if (typeof value === "object") {
      if (seen.has(value)) return SKIP;
      return { fields: captureFields(value, seen) };
    }
    return SKIP;
  }
  var SKIP = /* @__PURE__ */ Symbol("skip");
  var orNull = (node) => node === SKIP ? null : node;
  function captureFields(object, seen) {
    seen.add(object);
    const fields = {};
    for (const [key, value] of Object.entries(object)) {
      if (SKIPPED_FIELDS.has(key)) continue;
      const node = captureValue(value, seen);
      if (node !== SKIP) fields[key] = node;
    }
    return fields;
  }
  function captureState(root) {
    return { fields: captureFields(root, /* @__PURE__ */ new Set()) };
  }
  function materialize(node) {
    if (node === null || typeof node !== "object") return node;
    if ("bytes" in node) return node.bytes.slice();
    if ("array" in node) return node.array.map(materialize);
    if ("map" in node) return new Map(node.map.map(([key, item]) => [key, materialize(item)]));
    if ("set" in node) return new Set(node.set.map(materialize));
    const object = {};
    for (const [key, item] of Object.entries(node.fields)) object[key] = materialize(item);
    return object;
  }
  function restoreField(target, key, node) {
    const current = target[key];
    if (typeof current === "function") return;
    if (node === null || typeof node !== "object") {
      target[key] = node;
      return;
    }
    if ("bytes" in node) {
      if (isTyped(current) && current.constructor === node.bytes.constructor && current.length === node.bytes.length) {
        current.set(node.bytes);
      } else {
        target[key] = node.bytes.slice();
      }
      return;
    }
    if ("array" in node) {
      if (Array.isArray(current) && current.length === node.array.length) {
        node.array.forEach((item, i) => restoreField(current, String(i), item));
      } else {
        target[key] = materialize(node);
      }
      return;
    }
    if ("fields" in node) {
      if (current !== null && typeof current === "object" && !isTyped(current)) restoreInto(current, node.fields);
      else if (current === null || current === void 0) target[key] = materialize(node);
      return;
    }
    target[key] = materialize(node);
  }
  function restoreInto(target, fields) {
    for (const [key, node] of Object.entries(fields)) restoreField(target, key, node);
  }
  function restoreState(root, state) {
    if (state === null || typeof state !== "object" || !("fields" in state)) throw new Error("Not a machine state");
    restoreInto(root, state.fields);
  }

  // ../../../tmp/dl2/cv/src/vdp/tms9918.ts
  var ACTIVE_WIDTH = 256;
  var ACTIVE_LINES = 192;
  var BORDER_X = 8;
  var BORDER_Y = 8;
  var FRAME_WIDTH = ACTIVE_WIDTH + 2 * BORDER_X;
  var FRAME_HEIGHT = ACTIVE_LINES + 2 * BORDER_Y;
  var STATUS_INTERRUPT = 128;
  var STATUS_FIFTH_SPRITE = 64;
  var STATUS_COINCIDENCE = 32;
  var VRAM_SIZE = 16384;
  var SPRITE_TERMINATOR = 208;
  var MAX_SPRITES_PER_LINE = 4;
  var Tms9918 = class {
    vram = new Uint8Array(VRAM_SIZE);
    registers = new Uint8Array(8);
    status = 0;
    /** The 14-bit VRAM address used by the data port. */
    address = 0;
    /** True after the first byte of a two-byte control port write. */
    latched = false;
    latchedValue = 0;
    /** The read-ahead buffer: data port reads return the byte fetched by the previous access. */
    readBuffer = 0;
    /** The finished picture, FRAME_WIDTH x FRAME_HEIGHT colour indexes. */
    framebuffer = new Uint8Array(FRAME_WIDTH * FRAME_HEIGHT);
    /** Called whenever the INT output changes (on the ColecoVision it drives the Z80's NMI). */
    onInterrupt = () => {
    };
    interruptActive = false;
    /** Sprite pixels on the current line, for priority and coincidence. */
    spriteLine = new Uint8Array(ACTIVE_WIDTH);
    reset() {
      this.registers.fill(0);
      this.status = 0;
      this.address = 0;
      this.latched = false;
      this.latchedValue = 0;
      this.readBuffer = 0;
      this.updateInterrupt();
    }
    get interrupt() {
      return this.interruptActive;
    }
    // --- Ports ------------------------------------------------------------------------
    writeControl(value) {
      if (!this.latched) {
        this.latchedValue = value;
        this.address = this.address & 16128 | value;
        this.latched = true;
        return;
      }
      this.latched = false;
      if (value & 128) {
        this.registers[value & 7] = this.latchedValue;
        this.updateInterrupt();
        return;
      }
      this.address = (value & 63) << 8 | this.latchedValue;
      if ((value & 64) === 0) {
        this.readBuffer = this.vram[this.address];
        this.address = this.address + 1 & 16383;
      }
    }
    readStatus() {
      const value = this.status;
      this.status &= ~(STATUS_INTERRUPT | STATUS_FIFTH_SPRITE | STATUS_COINCIDENCE);
      this.latched = false;
      this.updateInterrupt();
      return value;
    }
    writeData(value) {
      this.latched = false;
      this.vram[this.address] = value;
      this.readBuffer = value;
      this.address = this.address + 1 & 16383;
    }
    readData() {
      this.latched = false;
      const value = this.readBuffer;
      this.readBuffer = this.vram[this.address];
      this.address = this.address + 1 & 16383;
      return value;
    }
    updateInterrupt() {
      const active = (this.status & STATUS_INTERRUPT) !== 0 && (this.registers[1] & 32) !== 0;
      if (active === this.interruptActive) return;
      this.interruptActive = active;
      this.onInterrupt(active);
    }
    // --- Timing -----------------------------------------------------------------------
    /** The end of the active picture: sets the frame flag (and INT, if enabled) and draws the border rows. */
    startVerticalBlank() {
      this.status |= STATUS_INTERRUPT;
      this.updateInterrupt();
      const backdrop = this.backdrop;
      this.framebuffer.fill(backdrop, 0, BORDER_Y * FRAME_WIDTH);
      this.framebuffer.fill(backdrop, (BORDER_Y + ACTIVE_LINES) * FRAME_WIDTH);
    }
    get backdrop() {
      return this.registers[7] & 15;
    }
    // --- Drawing ----------------------------------------------------------------------
    /** Draws active line `line` (0-191) into the framebuffer, and runs the sprite checks for it. */
    renderLine(line) {
      const frame = this.framebuffer;
      const start = (line + BORDER_Y) * FRAME_WIDTH;
      const backdrop = this.backdrop;
      frame.fill(backdrop, start, start + BORDER_X);
      frame.fill(backdrop, start + BORDER_X + ACTIVE_WIDTH, start + FRAME_WIDTH);
      const out = start + BORDER_X;
      const r0 = this.registers[0];
      const r1 = this.registers[1];
      if ((r1 & 64) === 0) {
        frame.fill(backdrop, out, out + ACTIVE_WIDTH);
        return;
      }
      if (r1 & 16) {
        this.renderText(line, out, backdrop);
        return;
      }
      if (r1 & 8) this.renderMulticolor(line, out, backdrop);
      else if (r0 & 2) this.renderGraphics2(line, out, backdrop);
      else this.renderGraphics1(line, out, backdrop);
      this.renderSprites(line, out);
    }
    /** Eight pixels of a pattern byte in two colours (0 = the backdrop). */
    drawPattern(out, pattern, foreground, background, backdrop) {
      const fg = foreground || backdrop;
      const bg = background || backdrop;
      const frame = this.framebuffer;
      for (let bit = 0; bit < 8; bit++) frame[out + bit] = pattern & 128 >> bit ? fg : bg;
    }
    renderGraphics1(line, out, backdrop) {
      const { vram, registers } = this;
      const names = (registers[2] & 15) << 10;
      const colors = registers[3] << 6;
      const patterns = (registers[4] & 7) << 11;
      const row = names + (line >> 3) * 32;
      for (let column = 0; column < 32; column++) {
        const name = vram[row + column];
        const color = vram[colors + (name >> 3)];
        this.drawPattern(out + column * 8, vram[patterns + name * 8 + (line & 7)], color >> 4, color & 15, backdrop);
      }
    }
    renderGraphics2(line, out, backdrop) {
      const { vram, registers } = this;
      const names = (registers[2] & 15) << 10;
      const colorBase = (registers[3] & 128) << 6;
      const colorMask = (registers[3] & 127) << 6 | 63;
      const patternBase = (registers[4] & 4) << 11;
      const patternMask = (registers[4] & 3) << 11 | 2047;
      const row = names + (line >> 3) * 32;
      const third = line >> 6 << 8;
      for (let column = 0; column < 32; column++) {
        const offset = ((third | vram[row + column]) << 3 | line & 7) & 8191;
        const color = vram[colorBase | offset & colorMask];
        this.drawPattern(out + column * 8, vram[patternBase | offset & patternMask], color >> 4, color & 15, backdrop);
      }
    }
    renderMulticolor(line, out, backdrop) {
      const { vram, registers, framebuffer } = this;
      const names = (registers[2] & 15) << 10;
      const patterns = (registers[4] & 7) << 11;
      const row = names + (line >> 3) * 32;
      const byteInPattern = (line >> 3 & 3) * 2 + (line >> 2 & 1);
      for (let column = 0; column < 32; column++) {
        const colors = vram[patterns + vram[row + column] * 8 + byteInPattern];
        const left = colors >> 4 || backdrop;
        const right = colors & 15 || backdrop;
        const x = out + column * 8;
        framebuffer.fill(left, x, x + 4);
        framebuffer.fill(right, x + 4, x + 8);
      }
    }
    /** 40 columns of 6-pixel characters, with 8 pixels of backdrop either side. */
    renderText(line, out, backdrop) {
      const { vram, registers, framebuffer } = this;
      const names = (registers[2] & 15) << 10;
      const patterns = (registers[4] & 7) << 11;
      const fg = registers[7] >> 4 || backdrop;
      const bg = backdrop;
      framebuffer.fill(bg, out, out + 8);
      framebuffer.fill(bg, out + 248, out + ACTIVE_WIDTH);
      const row = names + (line >> 3) * 40;
      for (let column = 0; column < 40; column++) {
        const pattern = vram[patterns + vram[row + column] * 8 + (line & 7)];
        const x = out + 8 + column * 6;
        for (let bit = 0; bit < 6; bit++) framebuffer[x + bit] = pattern & 128 >> bit ? fg : bg;
      }
    }
    /**
     * Draws the sprites on `line`: lower-numbered sprites win, only four fit on
     * a line (the fifth sets the 5S flag and its number), and any two sprites'
     * set pixels meeting set the coincidence flag.
     */
    renderSprites(line, out) {
      const { vram, registers, framebuffer, spriteLine } = this;
      const attributes = (registers[5] & 127) << 7;
      const patterns = (registers[6] & 7) << 11;
      const large = (registers[1] & 2) !== 0;
      const magnify = (registers[1] & 1) !== 0 ? 1 : 0;
      const size = (large ? 16 : 8) << magnify;
      spriteLine.fill(0);
      let visible = 0;
      let sprite = 0;
      for (; sprite < 32; sprite++) {
        const entry = attributes + sprite * 4;
        const rawY = vram[entry];
        if (rawY === SPRITE_TERMINATOR) break;
        const y = rawY > SPRITE_TERMINATOR ? rawY - 256 : rawY;
        const row = line - (y + 1);
        if (row < 0 || row >= size) continue;
        if (visible === MAX_SPRITES_PER_LINE) {
          if ((this.status & STATUS_FIFTH_SPRITE) === 0) {
            this.status = this.status & STATUS_INTERRUPT | this.status & STATUS_COINCIDENCE | STATUS_FIFTH_SPRITE | sprite;
          }
          break;
        }
        visible++;
        const color = vram[entry + 3];
        const x = vram[entry + 1] - (color & 128 ? 32 : 0);
        const name = large ? vram[entry + 2] & 252 : vram[entry + 2];
        const patternRow = row >> magnify;
        const left = vram[patterns + name * 8 + patternRow];
        const bits = large ? left << 8 | vram[patterns + name * 8 + 16 + patternRow] : left << 8;
        const width = large ? 16 : 8;
        const ink = color & 15;
        for (let px = 0; px < width << magnify; px++) {
          if ((bits & 32768 >> (px >> magnify)) === 0) continue;
          const sx = x + px;
          if (sx < 0 || sx >= ACTIVE_WIDTH) continue;
          const taken = spriteLine[sx];
          if (taken & 1) this.status |= STATUS_COINCIDENCE;
          if (ink && (taken & 2) === 0) {
            framebuffer[out + sx] = ink;
            spriteLine[sx] = 3;
          } else {
            spriteLine[sx] = taken | 1;
          }
        }
      }
      if ((this.status & STATUS_FIFTH_SPRITE) === 0) this.status = this.status & 224 | Math.min(sprite, 31);
    }
  };

  // ../../../tmp/dl2/cv/src/colecovision.ts
  var CPU_HZ = { ntsc: 3579545, pal: 3546894 };
  var LINES_PER_FRAME = { ntsc: 262, pal: 313 };
  var CYCLES_PER_LINE = 228;
  var ColecoVision = class {
    vdp = new Tms9918();
    psg = new Sn76489();
    sgm = new SuperGameModule();
    controllers = new Controllers();
    bus = new ColecoBus(this.vdp, this.psg, this.controllers, this.sgm);
    cpu = new Z80(this.bus);
    audio = new AudioMixer(this.psg, this.sgm.ay, () => this.sgm.enabled);
    tv = "ntsc";
    /** The scanline about to run (0 = the first line of the picture). */
    line = 0;
    /** CPU cycles the last line overran by, taken off the next one. */
    overrun = 0;
    /** Called once the picture of a frame is complete (at the start of vertical blank). */
    onFrame = () => {
    };
    constructor() {
      this.vdp.onInterrupt = (active) => {
        if (active) this.cpu.nmi();
      };
      this.reset();
    }
    get clockHz() {
      return CPU_HZ[this.tv];
    }
    get bios() {
      return this.bus.bios;
    }
    get cartridge() {
      return this.bus.cartridge;
    }
    setBios(bios) {
      if (bios && bios.length !== BIOS_SIZE) throw new Error(`The BIOS must be ${BIOS_SIZE} bytes.`);
      this.bus.bios = bios;
      this.reset();
    }
    /** Changing cartridges means switching off first, as the console's manual insists. */
    insertCartridge(cartridge) {
      this.bus.cartridge = cartridge;
      this.reset();
    }
    setTv(tv) {
      this.tv = tv;
      this.line = 0;
    }
    /** Power on: everything back to its initial state (RAM cleared). */
    reset() {
      this.cpu.reset();
      this.vdp.reset();
      this.psg.reset();
      this.sgm.reset();
      this.controllers.reset();
      this.bus.ram.fill(0);
      this.bus.cartridge?.reset();
      this.line = 0;
      this.overrun = 0;
    }
    /** The console's reset button: restarts the CPU, keeping memory. */
    pressReset() {
      this.cpu.reset();
      this.bus.cartridge?.reset();
    }
    /** Runs one scanline: the CPU for its share of cycles, then the VDP draws the line. */
    runLine() {
      const budget = CYCLES_PER_LINE - this.overrun;
      let ran = 0;
      while (ran < budget) ran += this.cpu.step();
      this.overrun = ran - budget;
      this.audio.run(ran);
      if (this.line < ACTIVE_LINES) this.vdp.renderLine(this.line);
      if (this.line === ACTIVE_LINES - 1) {
        this.vdp.startVerticalBlank();
        this.onFrame(this.vdp.framebuffer);
      }
      if (++this.line === LINES_PER_FRAME[this.tv]) this.line = 0;
    }
    /** Runs lines until the next frame's picture is complete. */
    runFrame() {
      do
        this.runLine();
      while (this.line !== ACTIVE_LINES);
    }
    /** Everything in the console except the BIOS and cartridge ROM (bank switching state included). */
    saveState() {
      return captureState(this);
    }
    /** Restores a saved state; the same kind of cartridge must already be in. */
    loadState(state) {
      restoreState(this, state);
    }
  };

  // ../../../tmp/dl2/cv/src/cart/cartridge.ts
  var StandardCartridge = class {
    constructor(rom) {
      this.rom = rom;
    }
    rom;
    kind = "standard";
    read(address) {
      const offset = address - 32768;
      return offset < this.rom.length ? this.rom[offset] : 255;
    }
    reset() {
    }
  };

  // ../../../tmp/dl2/cv/src/cart/megacart.ts
  var BANK_SIZE = 16384;
  var BANK_SELECT = 65472;
  var MegaCart = class {
    constructor(rom) {
      this.rom = rom;
      this.banks = Math.max(1, Math.ceil(rom.length / BANK_SIZE));
      this.fixedBank = this.banks - 1;
    }
    rom;
    kind = "megacart";
    banks;
    bank = 0;
    fixedBank;
    read(address) {
      if (address < 49152) return this.byte(this.fixedBank * BANK_SIZE + address - 32768);
      if (address >= BANK_SELECT) this.bank = (address - BANK_SELECT) % this.banks;
      return this.byte(this.bank * BANK_SIZE + address - 49152);
    }
    byte(offset) {
      return offset < this.rom.length ? this.rom[offset] : 255;
    }
    reset() {
      this.bank = 0;
    }
  };

  // ../../../tmp/dl2/cv/src/cart/detect.ts
  var STANDARD_MAX = 32768;
  function hasHeader(image, offset = 0) {
    const first = image[offset];
    const second = image[offset + 1];
    return first === 170 && second === 85 || first === 85 && second === 170;
  }
  function detectKind(image) {
    return image.length > STANDARD_MAX ? "megacart" : "standard";
  }
  function createCartridge(image, kind) {
    if (kind === "standard" && image.length > STANDARD_MAX) {
      throw new Error("That image is bigger than 32K, so it needs the MegaCart scheme.");
    }
    return kind === "megacart" ? new MegaCart(image) : new StandardCartridge(image);
  }

  // ../../../tmp/dl2/cv/src/vdp/palette.ts
  var PALETTE_RGB = [
    0,
    // 0 transparent
    0,
    // 1 black
    2213954,
    // 2 medium green
    6216824,
    // 3 light green
    5527021,
    // 4 dark blue
    8222460,
    // 5 light blue
    13914701,
    // 6 dark red
    4385781,
    // 7 cyan
    16536916,
    // 8 medium red
    16742776,
    // 9 light red
    13943124,
    // 10 dark yellow
    15126144,
    // 11 light yellow
    2207803,
    // 12 dark green
    13196218,
    // 13 magenta
    13421772,
    // 14 grey
    16777215
    // 15 white
  ];
  var PALETTE = Uint32Array.from(PALETTE_RGB, (rgb) => {
    const r = rgb >> 16 & 255;
    const g = rgb >> 8 & 255;
    const b = rgb & 255;
    return (4278190080 | b << 16 | g << 8 | r) >>> 0;
  });
  return __toCommonJS(entry_cv_exports);
})();
