import asyncio
async def action1():
    print("action 1 started")
    await asyncio.sleep(3)
    print("action 2 completed")
async def action2():
    print("action 2 started")
    print("action 3 started")
async def main():
    # await action1()
    # await action2()
    await asyncio.gather(action1(),action2())
asyncio.run(main())