#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

int main(){
    vector<int> a{8,3,7,2,6,4,9,1};
    struct Node { int x; Node* next; };
    vector<Node> nodes(a.size());
    Node *head=nullptr, *prev=nullptr;
    for(int i=int(a.size())-1;i>=0;--i){
        nodes[i]={a[i],head};
        head=&nodes[i];
    }
    while(head){
        Node* next=head->next;
        head->next=prev;
        prev=head;
        head=next;
    }
    for(;prev;prev=prev->next)
        cout << prev->x << ' ';
}
