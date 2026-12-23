# tests/frontier

Programs whose first line states what each must do: the exit it answers, the
class of error that refuses it, or what the compiler offers at a `??`. `mentl
test tests/frontier` judges them all. A `.transcript` beside a program holds the
commands typed about it and what each printed.

A script checks what neither a first line nor a transcript can state yet, such
as two processes over one saved image:

```sh
bash tools/frontier-gate.sh
```

It judges the pinned compiler, or the one whose path follows it, as in `bash
tools/frontier-gate.sh .build/probe/m2.wasm`.
