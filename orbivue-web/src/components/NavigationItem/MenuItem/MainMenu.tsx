import {
  Box,
  Button,
  Flex,
  HStack,
  Link,
  Menu,
  Portal,
  Separator,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react"

import {
  LuArrowRight,
  LuBuilding2,
  LuChevronDown,
  LuFactory,
  LuUsers,
} from "react-icons/lu"

const Demo = () => {
  return (
    <Box >
      <HStack as="header" gap="6">


        <HStack as="nav" gap="2">
          <Menu.Root>
            <Menu.Trigger asChild>
              <Button variant="ghost" size="sm">
                Solutions <LuChevronDown />
              </Button>
            </Menu.Trigger>
            <Portal>
              <Menu.Positioner>
                <Menu.Content p="3" width="auto">
                  <SimpleGrid columns={3} gap="2" width="lg">
                    {groups.map((group) => (
                      <Menu.ItemGroup key={group.title}>
                        <Menu.ItemGroupLabel>
                          <HStack
                            gap="1.5"
                            textStyle="xs"
                            fontWeight="medium"
                            color="fg.subtle"
                          >
                            <group.icon />
                            {group.title}
                          </HStack>
                        </Menu.ItemGroupLabel>
                        <Stack gap="1">
                          {group.links.map((link) => (
                            <Menu.Item key={link} value={link} asChild>
                              <a href="#">
                                <Text>{link}</Text>
                              </a>
                            </Menu.Item>
                          ))}
                        </Stack>
                      </Menu.ItemGroup>
                    ))}
                  </SimpleGrid>

                  <Separator my="2" />

                  <Flex justify="space-between" align="center" px="3" py="1">
                    <Text textStyle="sm" color="fg.muted">
                      Not sure where to start?
                    </Text>
                    <Menu.Item value="talk-to-sales" width="auto" asChild>
                      <a href="#">
                        <HStack gap="1" fontWeight="medium">
                          Talk to sales <LuArrowRight />
                        </HStack>
                      </a>
                    </Menu.Item>
                  </Flex>
                </Menu.Content>
              </Menu.Positioner>
            </Portal>
          </Menu.Root>

          <Link href="#" textStyle="sm" fontWeight="medium" px="3" py="2">
            Pricing
          </Link>
        </HStack>
      </HStack>
    </Box>
  )
}

const groups = [
  {
    title: "By team",
    icon: LuUsers,
    links: ["Engineering", "Design", "Marketing", "Support"],
  },
  {
    title: "By size",
    icon: LuBuilding2,
    links: ["Startups", "Mid-market", "Enterprise"],
  },
  {
    title: "By industry",
    icon: LuFactory,
    links: ["Fintech", "Healthcare", "Education", "Retail"],
  },
]

export default Demo
