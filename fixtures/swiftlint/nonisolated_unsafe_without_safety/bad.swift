nonisolated(unsafe) var counter = 0 // ✗

final class Box {
    nonisolated(unsafe) var value = 0 // ✗
}

let marker = "// SAFETY: a string, not a comment"
nonisolated(unsafe) var marked = 0 // ✗

// SAFETY:
nonisolated(unsafe) var empty = 0 // ✗
