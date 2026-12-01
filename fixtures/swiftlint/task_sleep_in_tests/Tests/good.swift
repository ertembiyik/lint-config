func awaits(events: AsyncStream<Int>) async {
    for await _ in events {
        break
    }
}
