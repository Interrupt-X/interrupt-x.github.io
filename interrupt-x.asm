bits 32
global _start

section .data
    name db "Interrupt-X", 10
    size equ $ - name

section .text
_start:
    mov eax, 4     ; write
    mov ebx, 1     ; stdout
    mov ecx, name
    mov edx, size
    int 0x80

    mov eax, 1     ; exit
    xor ebx, ebx
    int 0x80
