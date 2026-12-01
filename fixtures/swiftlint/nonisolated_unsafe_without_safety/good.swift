// SAFETY: written once at launch before any task starts.
nonisolated(unsafe) var launchDate = 0

final class Box {
    nonisolated(unsafe) var value = 0 // SAFETY: only read on the main thread.
    nonisolated func read() {}
}
// nonisolated(unsafe) in a comment stays quiet

// SAFETY: written once at launch before any task starts.
@MainActor
nonisolated(unsafe) var attributed = 0
